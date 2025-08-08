import { RestApiClient } from "./reset-client";

class UserApi {
  private client = new RestApiClient();
  private baseEndpoint = process.env.BASE_URL;

  async getProfile() {
    return this.client.get(`${this.baseEndpoint}/user/profile`);
  }

  async updateProfile(userData: {
    userName?: string;
    phone?: string;
    profilePic?: File;
  }) {
    const formData = new FormData();
    if (userData.userName) formData.append("userName", userData.userName);
    if (userData.phone) formData.append("phone", userData.phone);
    if (userData.profilePic) formData.append("profilePic", userData.profilePic);

    return this.client.put(`${this.baseEndpoint}/profile`, formData);
  }


  async changePassword(oldPassword: string, newPassword: string) {
    return this.client.put(`${this.baseEndpoint}/change-password`, {
      oldPassword,
      newPassword,
    });
  }

  async getWishlist() {
    return this.client.get(`${this.baseEndpoint}/wishlist`);
  }

  async addToWishlist(productId: string) {
    return this.client.post(`${this.baseEndpoint}/wishlist`, { productId });
  }

  async removeFromWishlist(productId: string) {
    return this.client.delete(`${this.baseEndpoint}/wishlist/${productId}`);
  }

  async getAddresses() {
    return this.client.get(`${this.baseEndpoint}/addresses`);
  }

  async addAddress(address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    isDefault?: boolean;
  }) {
    return this.client.post(`${this.baseEndpoint}/addresses`, address);
  }

  async updateAddress(addressId: string, address: {
    street?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
    isDefault?: boolean;
  }) {
    return this.client.put(`${this.baseEndpoint}/addresses/${addressId}`, address);
  }

  async deleteAddress(addressId: string) {
    return this.client.delete(`${this.baseEndpoint}/addresses/${addressId}`);
  }
}

export const userApi = new UserApi();