import NetworkConfig from "@/base/api/NetworkConfig"
import { RenewAccessTokenRequest, RenewAccessTokenResponse } from "../models/auth.models"
import { TokenManager } from "../session/token-manager"

export class TokenService {
  private static instance: TokenService
  private readonly renewAccessTokenEndpoint = "/auth/renew-access-token"

  private constructor() {}

  static getInstance(): TokenService {
    if (!TokenService.instance) {
      TokenService.instance = new TokenService()
    }
    return TokenService.instance
  }

  async renewAccessToken(
    request: RenewAccessTokenRequest,
  ): Promise<RenewAccessTokenResponse> {
    const response = await fetch(
      `${NetworkConfig.shared.baseURL}${this.renewAccessTokenEndpoint}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      },
    )

    const data: RenewAccessTokenResponse = await response.json()

    if (data.success) {
      await TokenManager.getInstance().setTokens(
        data.message.access_token,
        data.message.refresh_token,
      )
    }

    return data
  }
}
