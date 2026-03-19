export type AuthState = {
    accessToken: string | null
    refreshToken: string | null
    username: string | null
    rememberMe: boolean
}

export type SetCredentialsPayload = {
    accessToken: string
    refreshToken: string
    username: string
    rememberMe: boolean
}

