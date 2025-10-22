use async_graphql::{Request, Response};
use linera_sdk::{
    graphql::GraphQLMutationRoot,
    linera_base_types::{ContractAbi, ServiceAbi},
};
use serde::{Deserialize, Serialize};

pub struct MyGreeterAbi;

impl ContractAbi for MyGreeterAbi {
    type Operation = Operation;
    type Response = ();
}

impl ServiceAbi for MyGreeterAbi {
    type Query = Request;
    type QueryResponse = Response;
}

#[derive(Debug, Deserialize, Serialize, GraphQLMutationRoot)]
pub enum Operation {
    Greet,
}
