import {Button, Checkbox, Form, Input, Typography} from 'antd'
import {LockOutlined, UserOutlined} from '@ant-design/icons'
import {type ReactNode} from 'react'

export type LoginFormValues = {
    username: string
    password: string
    remember: boolean
}

export type LoginFormProps = {
    apiError: string | null
    isLoading: boolean
    onSubmit: (values: LoginFormValues) => void | Promise<void>
}

export const LoginForm = ({apiError, isLoading, onSubmit}: LoginFormProps) => {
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
                    allowClear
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
                className="flex justify-between items-center mb-4"
            >
                <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox className="!text-gray-400">Запомнить данные</Checkbox>
                </Form.Item>
            </div>

            <Form.Item>
                <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    loading={isLoading}
                    className="!rounded-xl !h-12 !font-semibold"
                >
                    Войти
                </Button>
            </Form.Item>
        </Form>
    )
}

