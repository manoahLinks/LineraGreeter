#!/bin/bash

# Script to start both Linera service and React client
echo "🚀 Starting Linera Greeter Services"
echo "=================================="
echo ""

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        return 0
    else
        return 1
    fi
}

# Start Linera service in background
echo "📡 Starting Linera service on port 8080..."
if check_port 8080; then
    echo "   ✅ Linera service already running on port 8080"
else
    echo "   🔄 Starting Linera service..."
    linera service --port 8080 &
    LINERA_PID=$!
    echo "   ✅ Linera service started (PID: $LINERA_PID)"
fi

# Wait a moment for Linera to start
echo "   ⏳ Waiting for Linera service to initialize..."
sleep 3

# Start React client
echo ""
echo "🌐 Starting React client..."
cd client

# Check if pnpm is available
if command -v pnpm &> /dev/null; then
    echo "   🔄 Starting development server with pnpm..."
    pnpm dev
else
    echo "   ❌ pnpm not found. Please install pnpm first."
    echo "   💡 Run: npm install -g pnpm"
    exit 1
fi
