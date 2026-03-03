import * as SecureStore from "expo-secure-store"

export interface ITokenManager {
  getAccessToken(): Promise<string | null>
  getRefreshToken(): Promise<string | null>
  setTokens(access: string, refresh: string): Promise<void>
  clear(): Promise<void>
}

export class TokenManager implements ITokenManager {
  private static instance: TokenManager

  private constructor() {}

  static getInstance() {
    if (!this.instance) {
      this.instance = new TokenManager()
    }
    return this.instance
  }

  async getAccessToken() {
    return SecureStore.getItemAsync("accessToken")
  }

  async getRefreshToken() {
    return SecureStore.getItemAsync("refreshToken")
  }

  async setTokens(access: string, refresh: string) {
    await SecureStore.setItemAsync("accessToken", access)
    await SecureStore.setItemAsync("refreshToken", refresh)
  }

  async clear() {
    await SecureStore.deleteItemAsync("accessToken")
    await SecureStore.deleteItemAsync("refreshToken")
  }
}
