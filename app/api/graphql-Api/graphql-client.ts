import axios, { AxiosInstance } from "axios";

export class GraphQLClient {
  private client: AxiosInstance;

  constructor() {
    const baseURL = process.env.NEXT_PUBLIC_BASE_URL;
    if (!baseURL) {
      throw new Error("NEXT_PUBLIC_BASE_URL environment variable is not set.");
    }
    this.client = axios.create({
      baseURL: `${baseURL}/graphql`,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async request<T>(
    query: string,
    variables: Record<string, unknown> = {}
  ): Promise<T> {
    try {
      const response = await this.client.post("", {
        query,
        variables,
      });

      return response.data.data as T;
    } catch (error: any) {
      console.error(
        "❌ Error sending GraphQL request:",
        error.response?.data || error.message
      );
      throw error;
    }
  }

  get instance() {
    return this.client;
  }
}