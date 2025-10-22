// Copyright (c) Zefchain Labs, Inc.
// SPDX-License-Identifier: Apache-2.0

//! Integration testing for the my_counter application.

#![cfg(not(target_arch = "wasm32"))]

use my_counter::Operation;
use linera_sdk::test::{QueryOutcome, TestValidator};

/// Tests setting a username and greeting
///
/// Creates the application on a `chain`, initializing it with a username "Alice"
/// then calls the greet operation and checks the greeting.
#[tokio::test(flavor = "multi_thread")]
async fn single_chain_test() {
    let (validator, module_id) =
        TestValidator::with_current_module::<my_counter::MyGreeterAbi, (), String>().await;
    let mut chain = validator.new_chain().await;

    let username = "Alice".to_string();
    let application_id = chain
        .create_application(module_id, (), username.clone(), vec![])
        .await;

    chain
        .add_block(|block| {
            block.with_operation(application_id, Operation::Greet);
        })
        .await;

    let QueryOutcome { response, .. } =
        chain.graphql_query(application_id, "query { username greeting }").await;
    let response_username = response["username"].as_str().expect("Failed to get the username");
    let greeting = response["greeting"].as_str().expect("Failed to get the greeting");

    assert_eq!(response_username, username);
    assert_eq!(greeting, "Hello, Alice!");
}
