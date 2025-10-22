# Linera Greeter - Complete Setup Guide

## 🚀 Quick Start

### Option 1: Automated Setup
```bash
# Start both services automatically
./start-services.sh
```

### Option 2: Manual Setup

#### 1. Start Linera Service
```bash
# In terminal 1
linera service
```

#### 2. Start React Client
```bash
# In terminal 2
cd client
pnpm dev
```

## 📋 Prerequisites

- **Linera CLI** installed and configured
- **Node.js** (v18+)
- **pnpm** package manager
- **Deployed greeter contract**

## 🔧 Services Overview

### Linera Service (Port 8080)
- **Purpose**: GraphQL API for blockchain interactions
- **URL**: `http://localhost:8080`
- **Features**: 
  - Contract queries and mutations
  - Blockchain state management
  - Application deployment

### React Client (Port 5173/5174/5175)
- **Purpose**: User interface for greeter contract
- **URL**: `http://localhost:5173` (or next available port)
- **Features**:
  - Beautiful responsive UI with Tailwind CSS
  - Real-time contract interaction
  - Mobile and desktop optimized

## 🎯 Application Configuration

### Contract Details
- **Application ID**: `30284449e59fe66b6bb0c1482952181f81324247172aa7ac6268bf9efb3dd3a2`
- **Chain ID**: `30284449e59fe66b6bb0c1482952181f81324247172aa7ac6268bf9efb3dd3a2`
- **Initial Username**: `mano`
- **Contract Type**: Greeter (stores username, provides greeting)

### Client Configuration
The React client is pre-configured with:
- **Linera Service URL**: `http://localhost:8080`
- **Chain ID**: Auto-filled with deployed contract chain
- **Application ID**: Auto-filled with deployed contract
- **GraphQL Endpoint**: `/chains/{chainId}/applications/{applicationId}/graphql`

## 🧪 Testing the Setup

1. **Open the React client** in your browser
2. **Click "Connect to Linera"** (should work automatically)
3. **View the greeter state** (username: "mano", greeting: "Hello, mano!")
4. **Click "Say Hello!"** to execute the greet operation
5. **Use "Refresh"** to update the state

## 🔍 Troubleshooting

### Connection Issues
- **ERR_CONNECTION_REFUSED**: Linera service not running
  ```bash
  linera service
  ```

### Port Conflicts
- **Port 8080 in use**: Change Linera service port
- **Port 5173 in use**: Vite will auto-select next available port

### Contract Issues
- **Application not found**: Verify application ID is correct
- **GraphQL errors**: Check contract deployment status

## 📱 Mobile Testing

The client is fully responsive:
- **Mobile**: Touch-optimized interface
- **Tablet**: Adaptive layout
- **Desktop**: Full-featured experience

## 🎨 UI Features

- **Tailwind CSS**: Modern, responsive design
- **Gradient backgrounds**: Beautiful visual appeal
- **Smooth animations**: Enhanced user experience
- **Status indicators**: Real-time connection status
- **Error handling**: Clear feedback for issues

## 🔄 Development Workflow

1. **Modify contract**: Edit files in `my-counter/src/`
2. **Rebuild contract**: `cd my-counter && cargo build --target wasm32-unknown-unknown --release`
3. **Redeploy**: `linera publish-and-create ...`
4. **Update client**: Change application ID in client
5. **Test changes**: Refresh browser and test functionality

## 📚 Next Steps

- **Customize the UI**: Modify Tailwind classes in components
- **Add features**: Extend the greeter contract functionality
- **Deploy to production**: Configure for production Linera network
- **Add authentication**: Implement user management
- **Scale up**: Add more complex blockchain interactions

## 🆘 Support

If you encounter issues:
1. Check that all services are running
2. Verify network connectivity
3. Review browser console for errors
4. Ensure contract is properly deployed
5. Check Linera service logs

Happy coding! 🎉
