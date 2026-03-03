import { User } from "./user.models"

export type AuthState = {
  status: "loading" | "authenticated" | "unauthenticated"
  user: User | null
}

export enum AuthMethod {
  LOCAL = "Local",
  GOOGLE = "Google",
}

type Tokens = {
  access_token: string
  refresh_token: string
}

export type RenewAccessTokenResponse = {
  success: boolean
  message: Tokens
}

export type RenewAccessTokenRequest = {
  refreshToken: string
}

export type LogInRequest =
  | {
      provider: AuthMethod
      local_login_dto: {
        username?: string
        email: string
        password: string
      }
    }
  | {
      provider: AuthMethod
      provider_login_dto: {
        provider_id_token: string
      }
    }
