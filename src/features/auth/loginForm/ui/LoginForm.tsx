import {Button, Checkbox, Form, Input, Typography} from 'antd'
import {LockOutlined, UserOutlined} from '@ant-design/icons'
import {type ReactNode} from 'react'

export interface LoginFormValues {
    username: string
    password: string
    remember: boolean
}

export interface LoginFormProps {
    apiError: string | null
    isLoading: boolean
    onSubmit: (values: LoginFormValues) => void | Promise<void>
}

export function LoginForm({apiError, isLoading, onSubmit}: LoginFormProps) {
    const [form] = Form.useForm<LoginFormValues>()

    const errorExtra: ReactNode =
        apiError != null ? <Typography.Text type="danger">{apiError}</Typography.Text> : undefined

    return (
        <Form<LoginFormValues>
            form={form}
            layout="vertical"
            onFinish={onSubmit}
            onFinishFailed={(info) => console.log('[login] onFinishFailed', info)}
            requiredMark={false}
            initialValues={{remember: true}}
        >
            <Form.Item
                label="Логин"
                name="username"
                rules={[{required: true, message: 'Введите логин'}]}
                validateStatus={apiError ? 'error' : undefined}
            >
                <Input
                    size="large"
                    placeholder="Логин"
                    prefix={<UserOutlined style={{color: '#9ca3af'}}/>}
                />
            </Form.Item>

            <Form.Item
                label="Пароль"
                name="password"
                rules={[{required: true, message: 'Введите пароль'}]}
                validateStatus={apiError ? 'error' : undefined}
                extra={errorExtra}
            >
                <Input.Password
                    size="large"
                    placeholder="Пароль"
                    prefix={<LockOutlined style={{color: '#9ca3af'}}/>}
                />
            </Form.Item>

            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 16,
                }}
            >
                <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox style={{color: '#9ca3af'}}>Запомнить данные</Checkbox>
                </Form.Item>
            </div>

            <Form.Item>
                <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    loading={isLoading}
                    style={{borderRadius: 12, height: 48, fontWeight: 600}}
                >
                    Войти
                </Button>
            </Form.Item>
        </Form>
    )
}

