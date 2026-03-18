import type {PropsWithChildren} from 'react'
import {ConfigProvider, theme} from 'antd'

export const AntdProvider = ({children}: PropsWithChildren) => {
    return (
        <ConfigProvider
            theme={{
                algorithm: theme.defaultAlgorithm,
                token: {
                    colorPrimary: '#2357FF',
                    borderRadius: 8,
                    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                },
            }}
        >
            {children}
        </ConfigProvider>
    )
}

