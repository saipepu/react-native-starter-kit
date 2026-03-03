import { DefaultApiResponse } from "@/base/api/DefaultApiResponse.dto"
import { getRequest, postRequest } from "@/base/api/NetworkManager"
import { Alert } from "react-native"
import { LogInRequest } from "../models/auth.models"
import { User } from "../models/user.models"
import { ITokenManager, TokenManager } from "../session/token-manager"
import { TokenService } from "./token.service"

export interface IAuthService {
  login(dto: LogInRequest): Promise<User>
  getSession(): Promise<User>
  refreshAccessToken(): Promise<string>
  logout(): Promise<void>
}

class AuthService implements IAuthService {
  // should we inject this dependencies?
  private tokenManager: ITokenManager = TokenManager.getInstance()
  private tokenService: TokenService = TokenService.getInstance()

  async login(dto: LogInRequest): Promise<User> {
    const response = await postRequest<DefaultApiResponse<any>>("/auth/sign-in", dto)
    console.log(response, "response")

    const { access_token: accessToken, refresh_token: refreshToken } = response.message

    if (!accessToken || !refreshToken) {
      throw new Error("Invalid login response")
    }

    await this.tokenManager.setTokens(accessToken, refreshToken)

    return this.getSession()
  }

  async getSession(): Promise<User> {
    const response = await getRequest<DefaultApiResponse<User>>("/auth/me")
    return response.message
  }

  async refreshAccessToken(): Promise<string> {
    const refreshToken = await this.tokenManager.getRefreshToken()

    if (!refreshToken) {
      throw new Error("No refresh token available")
    }

    const response = await this.tokenService.renewAccessToken({
      refreshToken: refreshToken,
    })

    if (!response.success) {
      throw new Error("Failed to refresh access token")
    }

    return response.message.access_token
  }

  async logout(): Promise<void> {
    await this.tokenManager.clear()
    Alert.alert("Logout Success", "You have successfully logged out.")
  }
}

export const authService = new AuthService()
