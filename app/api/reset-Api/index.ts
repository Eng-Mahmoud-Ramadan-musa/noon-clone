// src/api/index.ts
import { adminApi } from "./admin";
import { authApi } from "./auth";
import { publicApi } from "./public";
import { sellerApi } from "./seller";
import { userApi } from "./user";

export function RestApi() {
  return {
    auth: authApi,
    public: publicApi,
    user: userApi,
    admin: adminApi,
    seller: sellerApi,
  }
}
