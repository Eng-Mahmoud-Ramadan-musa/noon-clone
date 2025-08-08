import { CATEGORY_FRAGMENT, ORDER_FRAGMENT, PRODUCT_FRAGMENT, USER_FRAGMENT } from "./fragment";

export const ALL_ADMINS_QUERY = `
  ${USER_FRAGMENT}
  query {
    allAdmins {
      ...UserFragment
    }
  }
`;

export const ALL_SELLERS_QUERY = `
  ${USER_FRAGMENT}
  query {
    allSellers {
      ...UserFragment
    }
  }
`;

export const ALL_USERS_QUERY = `
  ${USER_FRAGMENT}
  query {
    allUsers {
      ...UserFragment
    }
  }
`;

export const ALL_PRODUCTS_QUERY = `
  ${PRODUCT_FRAGMENT}
  query {
    allProducts {
      ...ProductFragment
    }
  }
`;

export const ALL_CATEGORIES_QUERY = `
  ${CATEGORY_FRAGMENT}
  query {
    allCategories {
      ...CategoryFragment
    }
  }
`;

export const ALL_ORDERS_QUERY = `
  ${ORDER_FRAGMENT}
  query {
    allOrders {
      ...OrderFragment
    }
  }
`;
