import {AppRouter} from './router/AppRouter'
import {useEffect} from 'react'
import {useDispatch} from 'react-redux'
import {restoreFromStorage} from '../entities/auth/model/authSlice'
import type {AppDispatch} from './store/store'

export const RootApp = () => {
    const dispatch = useDispatch<AppDispatch>()

    useEffect(() => {
        dispatch(restoreFromStorage())
    }, [dispatch])

    return <AppRouter/>
}

