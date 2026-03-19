import type {PayloadAction} from '@reduxjs/toolkit'
import {createSlice} from '@reduxjs/toolkit'
import {clearAllStorages, emptyAuthState, getStoredState, persistCredentials} from './authStorage'
import type {AuthState, SetCredentialsPayload} from './types'

const initialState: AuthState = getStoredState()

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials(state, action: PayloadAction<SetCredentialsPayload>) {
            const {accessToken, refreshToken, username, rememberMe} = action.payload
            state.accessToken = accessToken
            state.refreshToken = refreshToken
            state.username = username
            state.rememberMe = rememberMe
            clearAllStorages()
            persistCredentials(action.payload)
        },
        restoreFromStorage(state) {
            const storedState = getStoredState()
            state.accessToken = storedState.accessToken
            state.refreshToken = storedState.refreshToken
            state.username = storedState.username
            state.rememberMe = storedState.rememberMe
        },
        logout(state) {
            state.accessToken = emptyAuthState.accessToken
            state.refreshToken = emptyAuthState.refreshToken
            state.username = emptyAuthState.username
            state.rememberMe = emptyAuthState.rememberMe
            clearAllStorages()
        },
    },
})

export const {setCredentials, restoreFromStorage, logout} = authSlice.actions
export const authReducer = authSlice.reducer

