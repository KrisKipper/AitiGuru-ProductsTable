import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type AuthStorageType = 'local' | 'session'

export interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  username: string | null
  rememberMe: boolean
}

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  username: null,
  rememberMe: false,
}

interface SetCredentialsPayload {
  accessToken: string
  refreshToken: string
  username: string
  rememberMe: boolean
}

const ACCESS_TOKEN_KEY = 'aitiguru_access_token'
const REFRESH_TOKEN_KEY = 'aitiguru_refresh_token'
const USERNAME_KEY = 'aitiguru_username'

function getStorage(rememberMe: boolean): Storage {
  return rememberMe ? window.localStorage : window.sessionStorage
}

function persistCredentials(payload: SetCredentialsPayload) {
  const storage = getStorage(payload.rememberMe)
  storage.setItem(ACCESS_TOKEN_KEY, payload.accessToken)
  storage.setItem(REFRESH_TOKEN_KEY, payload.refreshToken)
  storage.setItem(USERNAME_KEY, payload.username)
}

function clearAllStorages() {
  window.localStorage.removeItem(ACCESS_TOKEN_KEY)
  window.localStorage.removeItem(REFRESH_TOKEN_KEY)
  window.localStorage.removeItem(USERNAME_KEY)
  window.sessionStorage.removeItem(ACCESS_TOKEN_KEY)
  window.sessionStorage.removeItem(REFRESH_TOKEN_KEY)
  window.sessionStorage.removeItem(USERNAME_KEY)
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<SetCredentialsPayload>) {
      const { accessToken, refreshToken, username, rememberMe } = action.payload
      state.accessToken = accessToken
      state.refreshToken = refreshToken
      state.username = username
      state.rememberMe = rememberMe
      clearAllStorages()
      persistCredentials(action.payload)
    },
    restoreFromStorage(state) {
      const localAccess = window.localStorage.getItem(ACCESS_TOKEN_KEY)
      const sessionAccess = window.sessionStorage.getItem(ACCESS_TOKEN_KEY)

      const storage: Storage | null = localAccess
        ? window.localStorage
        : sessionAccess
          ? window.sessionStorage
          : null

      if (!storage) {
        return
      }

      state.accessToken = storage.getItem(ACCESS_TOKEN_KEY)
      state.refreshToken = storage.getItem(REFRESH_TOKEN_KEY)
      state.username = storage.getItem(USERNAME_KEY)
      state.rememberMe = storage === window.localStorage
    },
    logout(state) {
      state.accessToken = null
      state.refreshToken = null
      state.username = null
      state.rememberMe = false
      clearAllStorages()
    },
  },
})

export const { setCredentials, restoreFromStorage, logout } = authSlice.actions
export const authReducer = authSlice.reducer

