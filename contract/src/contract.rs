#![cfg_attr(target_arch = "wasm32", no_main)]

mod state;

use linera_sdk::{
    linera_base_types::WithContractAbi,
    views::{RootView, View},
    Contract, ContractRuntime,
};

use my_counter::Operation;

use self::state::MyGreeterState;

pub struct MyGreeterContract {
    state: MyGreeterState,
    runtime: ContractRuntime<Self>,
}

linera_sdk::contract!(MyGreeterContract);

impl WithContractAbi for MyGreeterContract {
    type Abi = my_counter::MyGreeterAbi;
}

impl Contract for MyGreeterContract {
    type Message = ();
    type Parameters = ();
    type InstantiationArgument = String;
    type EventValue = ();

    async fn load(runtime: ContractRuntime<Self>) -> Self {
        let state = MyGreeterState::load(runtime.root_view_storage_context())
            .await
            .expect("Failed to load state");
        MyGreeterContract { state, runtime }
    }

    async fn instantiate(&mut self, argument: Self::InstantiationArgument) {
        // validate that the application parameters were configured correctly.
        self.runtime.application_parameters();
        self.state.username.set(argument);
    }

    async fn execute_operation(&mut self, operation: Self::Operation) -> Self::Response {
        match operation {
            Operation::Greet => {
                // The greet operation doesn't change state, just logs the greeting
                let username = self.state.username.get();
                println!("Hello, {}!", username);
            }
        }
    }

    async fn execute_message(&mut self, _message: Self::Message) {}

    async fn store(mut self) {
        self.state.save().await.expect("Failed to save state");
    }
}

#[cfg(test)]
mod tests {
    use futures::FutureExt as _;
    use linera_sdk::{util::BlockingWait, views::View, Contract, ContractRuntime};

    use my_counter::Operation;

    use super::{MyGreeterContract, MyGreeterState};

    #[test]
    fn operation() {
        let username = "Alice".to_string();
        let mut app = create_and_instantiate_app(username.clone());

        let _response = app
            .execute_operation(Operation::Greet)
            .now_or_never()
            .expect("Execution of application operation should not await anything");

        assert_eq!(*app.state.username.get(), username);
    }

    fn create_and_instantiate_app(username: String) -> MyGreeterContract {
        let runtime = ContractRuntime::new().with_application_parameters(());
        let mut contract = MyGreeterContract {
            state: MyGreeterState::load(runtime.root_view_storage_context())
                .blocking_wait()
                .expect("Failed to read from mock key value store"),
            runtime,
        };

        contract
            .instantiate(username.clone())
            .now_or_never()
            .expect("Initialization of application state should not await anything");

        assert_eq!(*contract.state.username.get(), username);

        contract
    }
}
