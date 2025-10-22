#!/bin/bash
# Build script that ensures target directory is local
unset CARGO_TARGET_DIR
cargo "$@"
