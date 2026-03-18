import {Input, Typography} from 'antd'
import {SearchOutlined} from '@ant-design/icons'
import {useEffect, useMemo, useState} from 'react'

type ProductsHeaderProps = {
    search: string
    onSearch: (value: string) => void
}

export const Header = ({search, onSearch}: ProductsHeaderProps) => {
    const [value, setValue] = useState(search)

    useEffect(() => {
        setValue(search)
    }, [search])

    const debouncedSearch = useMemo(() => {
        let t: number | undefined
        return (next: string) => {
            window.clearTimeout(t)
            t = window.setTimeout(() => onSearch(next), 300)
        }
    }, [onSearch])

    return (
        <div className="bg-white px-[30px] py-[26px] flex items-center gap-s3">
            <Typography.Title
                level={3}
                className="!m-0 !font-cairo !font-bold !text-[24px] !leading-[24px] !text-[#202020]"
            >
                Товары
            </Typography.Title>

            <div className="flex-1 flex justify-center">
                <Input
                    value={value}
                    onChange={(e) => {
                        const next = e.target.value
                        setValue(next)
                        debouncedSearch(next.trim())
                    }}
                    onPressEnter={() => onSearch(value.trim())}
                    allowClear
                    placeholder="Найти"
                    prefix={<SearchOutlined className="text-[#999999]"/>}
                    className="max-w-[53vw] h-[48px] flex items-center justify-center !bg-[#F3F3F3] !border-0 !shadow-none !rounded-[8px] gap-[8px] py-[12px] px-[20px]"
                    styles={{
                        input: {
                            background: 'transparent',
                            height: 24,
                        },
                    }}
                />
            </div>


        </div>
    )
}

