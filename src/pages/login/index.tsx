import {Card, Divider, message, Typography} from 'antd'
import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {useLoginMutation} from '../../shared/api/authApi'
import {useDispatch} from 'react-redux'
import {setCredentials} from '../../entities/auth/model/authSlice'
import type {AppDispatch} from '../../app/providers/StoreProvider'
import logo from '../../assets/logo-background.svg'
import {LoginForm, type LoginFormValues} from '../../features/auth/loginForm/ui/LoginForm'

export default function LoginPage() {
    const [login, {isLoading}] = useLoginMutation()
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()
    const [apiError, setApiError] = useState<string | null>(null)

    const handleFinish = async (values: LoginFormValues) => {
        // Debug: если в Network пусто, сначала проверяем что submit вообще срабатывает
        console.log('[login] onFinish', values)
        setApiError(null)
        try {
            const response = await login({
                username: values.username,
                password: values.password,
                expiresInMins: 60,
            }).unwrap()

            dispatch(
                setCredentials({
                    accessToken: response.accessToken,
                    refreshToken: response.refreshToken,
                    username: response.username,
                    rememberMe: values.remember,
                }),
            )

            message.success('Вы успешно вошли')
            navigate('/products')
        } catch (error) {
            console.log('[login] login error', error)
            // DummyJSON возвращает текст ошибки в поле message
            const err = error as { data?: { message?: string }; status?: number }
            const msg =
                err.data?.message ??
                (err.status === 400 ? 'Неверный логин или пароль' : 'Не удалось выполнить вход')
            setApiError(msg)
            message.error(msg)
        }
    }

    const handleRegister = () => message.info('Регистрация не требуется для тестового');

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f5f7fb',
            }}
        >
            <Card
                style={{
                    width: 420,
                    padding: '28px 36px',
                    boxShadow: '0 18px 45px rgba(15, 23, 42, 0.12)',
                    borderRadius: 24,
                }}
                variant="borderless"
            >
                <div style={{textAlign: 'center', marginBottom: 24}}>
                    <img
                        src={logo}
                        alt="AitiGuru"
                        style={{
                            width: 52,
                            objectFit: 'contain',
                            margin: '0 auto',
                        }}
                    />
                    <Typography.Title level={2} style={{marginBottom: 6}}>
                        Добро пожаловать!
                    </Typography.Title>
                    <Typography.Text style={{color: '#9ca3af'}}>Пожалуйста, авторизуйтесь</Typography.Text>
                </div>

                <LoginForm apiError={apiError} isLoading={isLoading} onSubmit={handleFinish}/>

                <Divider plain style={{margin: '6px 0 14px', color: '#9ca3af'}}>
                    или
                </Divider>

                <div style={{textAlign: 'center', color: '#6b7280'}}>
                    Нет аккаунта?{' '}
                    <Typography.Link
                        onClick={handleRegister}
                        style={{fontWeight: 600}}
                    >
                        Создать
                    </Typography.Link>
                </div>

            </Card>
        </div>
    )
}

