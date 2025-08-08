export const DELETE_USER_MUTATION = `
  mutation($id: ID!) {
    deleteUser(deleteUser: { id: $id })
  }
`;

export const UPDATE_USER_ROLE_MUTATION = `
  mutation($id: ID!, $role: String!) {
    updateUserRole(updateUserRole: { id: $id, role: $role }) {
      _id
      userName
      email
      role
    }
  }
`;

export const DELETE_CATEGORY_MUTATION = `
  mutation($id: ID!) {
    deleteCategory(deleteCategory: { id: $id })
  }
`;


export const DELETE_PRODUCT_MUTATION = `
  mutation($id: ID!) {
    deleteProduct(deleteProduct: { id: $id })
  }
`;

