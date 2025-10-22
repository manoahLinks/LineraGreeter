import axios from 'axios';

export interface GreeterState {
  username: string;
  greeting: string;
}

export interface LineraClientConfig {
  baseUrl: string;
  chainId: string;
  applicationId: string;
}

export class LineraClient {
  private config: LineraClientConfig;

  constructor(config: LineraClientConfig) {
    this.config = config;
  }

  private getGraphQLUrl(): string {
    return `${this.config.baseUrl}/chains/${this.config.chainId}/applications/${this.config.applicationId}/graphql`;
  }

  async queryGreeter(): Promise<GreeterState> {
    const query = `
      query {
        username
        greeting
      }
    `;

    try {
      const response = await axios.post(this.getGraphQLUrl(), {
        query,
        variables: {}
      });

      if (response.data.errors) {
        throw new Error(`GraphQL errors: ${JSON.stringify(response.data.errors)}`);
      }

      return response.data.data;
    } catch (error) {
      console.error('Error querying greeter:', error);
      throw error;
    }
  }

  async executeGreet(): Promise<void> {
    const mutation = `
      mutation {
        greet
      }
    `;

    try {
      const response = await axios.post(this.getGraphQLUrl(), {
        query: mutation,
        variables: {}
      });

      if (response.data.errors) {
        throw new Error(`GraphQL errors: ${JSON.stringify(response.data.errors)}`);
      }
    } catch (error) {
      console.error('Error executing greet:', error);
      throw error;
    }
  }
}

// Default configuration - you can modify these values
export const defaultLineraConfig: LineraClientConfig = {
  baseUrl: 'http://localhost:8080', // Default Linera service URL
  chainId: 'cb91a57b50c7ac7f6e11ac5f10099e0f861b3af9981bbbeea982d7e8cb2e2b3f', // Chain ID
  applicationId: '6a57ce7caec7ae91d7de37682e38381b17a8da56edce0c6ca50f066dd8e65020' // Your deployed application ID
};
