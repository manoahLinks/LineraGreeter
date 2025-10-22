# Linera Greeter Client

A React client application for interacting with the Linera Greeter contract.

## Features

- **Configuration Management**: Set up Linera service URL and application ID
- **Real-time State**: View current username and greeting from the contract
- **Interactive Operations**: Execute greet operations on the blockchain
- **Error Handling**: Comprehensive error handling and retry mechanisms
- **Responsive Design**: Mobile-friendly interface

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm package manager
- A running Linera service
- Deployed greeter contract

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Start the development server:
```bash
pnpm dev
```

3. Open your browser to `http://localhost:5173`

### Configuration

1. **Linera Service URL**: Default is `http://localhost:8080`
   - Update this to match your Linera service endpoint
   - For testnet, use the appropriate validator URL

2. **Application ID**: Default is set to the deployed greeter contract
   - Replace with your actual deployed application ID
   - You can get this from the `linera publish-and-create` command output

### Usage

1. **Connect to Linera**: 
   - Enter your Linera service URL and application ID
   - Click "Connect" to establish connection

2. **View Contract State**:
   - The current username and greeting will be displayed
   - Use "Refresh" to update the state

3. **Execute Operations**:
   - Click "Say Hello!" to execute the greet operation
   - The contract will log the greeting to the console

## Architecture

### Components

- **LineraConfig**: Configuration component for setting up Linera connection
- **Greeter**: Main component for interacting with the greeter contract
- **LineraClient**: Service class for handling GraphQL operations
- **useGreeter**: Custom hook for managing greeter state

### Services

- **LineraClient**: Handles all communication with the Linera service
  - `queryGreeter()`: Fetches current contract state
  - `executeGreet()`: Executes the greet operation

### State Management

The application uses React hooks for state management:
- Local state for configuration and UI
- Custom hook for greeter contract interaction
- Automatic error handling and loading states

## Development

### Project Structure

```
src/
├── components/
│   ├── Greeter.tsx          # Main greeter component
│   └── LineraConfig.tsx     # Configuration component
├── hooks/
│   └── useGreeter.ts        # Custom hook for greeter logic
├── services/
│   └── lineraClient.ts      # Linera service client
├── App.tsx                  # Main application component
├── App.css                  # Application styles
└── main.tsx                 # Application entry point
```

### Available Scripts

- `pnpm dev`: Start development server
- `pnpm build`: Build for production
- `pnpm preview`: Preview production build
- `pnpm lint`: Run ESLint

## Integration with Linera Contract

This client is designed to work with the Linera Greeter contract that:

1. **Stores a username** as the initial state
2. **Provides a greet operation** that logs a greeting
3. **Exposes GraphQL queries** for username and greeting

### Contract Operations

- **Query**: `{ username, greeting }`
- **Mutation**: `greet`

### Expected Contract Interface

```graphql
type Query {
  username: String!
  greeting: String!
}

type Mutation {
  greet: Boolean!
}
```

## Troubleshooting

### Common Issues

1. **Connection Failed**: 
   - Verify Linera service is running
   - Check the service URL is correct
   - Ensure CORS is configured properly

2. **Application Not Found**:
   - Verify the application ID is correct
   - Ensure the contract is deployed and active

3. **GraphQL Errors**:
   - Check the contract schema matches expectations
   - Verify the application is properly initialized

### Debug Mode

Enable debug logging by opening browser developer tools and checking the console for detailed error messages.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the Linera Playground and follows the same licensing terms.