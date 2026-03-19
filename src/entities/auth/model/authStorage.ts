import type {AuthState, SetCredentialsPayload} from './types'

const ACCESS_TOKEN_KEY = 'aitiguru_access_token'
const REFRESH_TOKEN_KEY = 'aitiguru_refresh_token'
const USERNAME_KEY = 'aitiguru_username'

export const emptyAuthState: AuthState = {
    accessToken: null,
    refreshToken: null,
    username: null,
    rememberMe: false,
}

function getStorage(rememberMe: boolean): Storage {
    return rememberMe ? window.localStorage : window.sessionStorage
}

export function persistCredentials(payload: SetCredentialsPayload) {
    const storage = getStorage(payload.rememberMe)
    storage.setItem(ACCESS_TOKEN_KEY, payload.accessToken)
    storage.setItem(REFRESH_TOKEN_KEY, payload.refreshToken)
    storage.setItem(USERNAME_KEY, payload.username)
}

export function clearAllStorages() {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY)
    window.localStorage.removeItem(REFRESH_TOKEN_KEY)
    window.localStorage.removeItem(USERNAME_KEY)
    window.sessionStorage.removeItem(ACCESS_TOKEN_KEY)
    window.sessionStorage.removeItem(REFRESH_TOKEN_KEY)
    window.sessionStorage.removeItem(USERNAME_KEY)
}

function resolveStorage(): Storage | null {
    if (typeof window === 'undefined') {
        return null
    }

    const localAccess = window.localStorage.getItem(ACCESS_TOKEN_KEY)
    const sessionAccess = window.sessionStorage.getItem(ACCESS_TOKEN_KEY)
    return localAccess ? window.localStorage : sessionAccess ? window.sessionStorage : null
}

export function getStoredState(): AuthState {
    const storage = resolveStorage()
    if (!storage) {
        return emptyAuthState
    }

    return {
        accessToken: storage.getItem(ACCESS_TOKEN_KEY),
        refreshToken: storage.getItem(REFRESH_TOKEN_KEY),
        username: storage.getItem(USERNAME_KEY),
        rememberMe: storage === window.localStorage,
    }
}

