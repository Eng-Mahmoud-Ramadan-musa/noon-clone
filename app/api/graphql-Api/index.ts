import * as Queries from "./queries";
import * as Mutations from "./mutations";
import { GraphQLClient } from "./graphql-client";

class GraphQLApi {
  private client = new GraphQLClient();

  // Queries
  getAdmins() {
    return this.client.request(Queries.ALL_ADMINS_QUERY);
  }

  getSellers() {
    return this.client.request(Queries.ALL_SELLERS_QUERY);
  }

  getUsers() {
    return this.client.request(Queries.ALL_USERS_QUERY);
  }

  getProducts() {
    return this.client.request(Queries.ALL_PRODUCTS_QUERY);
  }

  getCategories() {
    return this.client.request(Queries.ALL_CATEGORIES_QUERY);
  }

  getOrders() {
    return this.client.request(Queries.ALL_ORDERS_QUERY);
  }

  // Mutations
  deleteUser(id: string) {
    return this.client.request(Mutations.DELETE_USER_MUTATION, { id });
  }

  updateUserRole(id: string, role: string) {
    return this.client.request(Mutations.UPDATE_USER_ROLE_MUTATION, { id, role });
  }

  deleteCategory(id: string) {
    return this.client.request(Mutations.DELETE_CATEGORY_MUTATION, { id });
  }

  deleteProduct(id: string) {
    return this.client.request(Mutations.DELETE_PRODUCT_MUTATION, { id });
  }
}

export const graphQLApi = new GraphQLApi();
