#![cfg_attr(target_arch = "wasm32", no_main)]

mod state;

use std::sync::Arc;

use async_graphql::{EmptySubscription, Object, Schema};
use linera_sdk::{
    graphql::GraphQLMutationRoot, linera_base_types::WithServiceAbi, views::View, Service,
    ServiceRuntime,
};

use my_counter::Operation;

use self::state::MyGreeterState;

pub struct MyGreeterService {
    state: MyGreeterState,
    runtime: Arc<ServiceRuntime<Self>>,
}

linera_sdk::service!(MyGreeterService);

impl WithServiceAbi for MyGreeterService {
    type Abi = my_counter::MyGreeterAbi;
}

impl Service for MyGreeterService {
    type Parameters = ();

    async fn new(runtime: ServiceRuntime<Self>) -> Self {
        let state = MyGreeterState::load(runtime.root_view_storage_context())
            .await
            .expect("Failed to load state");
        MyGreeterService {
            state,
            runtime: Arc::new(runtime),
        }
    }

    async fn handle_query(&self, query: Self::Query) -> Self::QueryResponse {
        Schema::build(
            QueryRoot {
                username: self.state.username.get().clone(),
            },
            Operation::mutation_root(self.runtime.clone()),
            EmptySubscription,
        )
        .finish()
        .execute(query)
        .await
    }
}

struct QueryRoot {
    username: String,
}

#[Object]
impl QueryRoot {
    async fn username(&self) -> &String {
        &self.username
    }
    
    async fn greeting(&self) -> String {
        format!("Hello, {}!", self.username)
    }
}

#[cfg(test)]
mod tests {
    use std::sync::Arc;

    use async_graphql::{Request, Response, Value};
    use futures::FutureExt as _;
    use linera_sdk::{util::BlockingWait, views::View, Service, ServiceRuntime};
    use serde_json::json;

    use super::{MyGreeterService, MyGreeterState};

    #[test]
    fn query() {
        let username = "Alice".to_string();
        let runtime = Arc::new(ServiceRuntime::<MyGreeterService>::new());
        let mut state = MyGreeterState::load(runtime.root_view_storage_context())
            .blocking_wait()
            .expect("Failed to read from mock key value store");
        state.username.set(username.clone());

        let service = MyGreeterService { state, runtime };
        let request = Request::new("{ username greeting }");

        let response = service
            .handle_query(request)
            .now_or_never()
            .expect("Query should not await anything");

        let expected = Response::new(Value::from_json(json!({
            "username": "Alice",
            "greeting": "Hello, Alice!"
        })).unwrap());

        assert_eq!(response, expected)
    }
}
