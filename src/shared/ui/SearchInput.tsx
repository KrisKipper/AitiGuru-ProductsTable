import {Input} from 'antd'
import {SearchOutlined} from '@ant-design/icons'
import {type ChangeEvent, useEffect, useRef, useState} from 'react'

type SearchInputProps = {
    value: string
    onValueChange: (value: string) => void
    onSearch: (value: string) => void
    placeholder?: string
    debounceMs?: number
}

export const SearchInput = ({
                                value,
                                onValueChange,
                                onSearch,
                                placeholder = 'Найти',
                                debounceMs = 300,
                            }: SearchInputProps) => {
    const [localValue, setLocalValue] = useState(value)
    const timeoutRef = useRef<number | null>(null)

    useEffect(() => {
        setLocalValue(value)
    }, [value])

    useEffect(() => {
        return () => {
            if (timeoutRef.current != null) {
                window.clearTimeout(timeoutRef.current)
            }
        }
    }, [])

    const debouncedSearch = (next: string) => {
        if (timeoutRef.current != null) {
            window.clearTimeout(timeoutRef.current)
        }
        timeoutRef.current = window.setTimeout(() => onSearch(next), debounceMs)
    }

    const changeSearch = (e: ChangeEvent<HTMLInputElement>) => {
        const next = e.target.value
        setLocalValue(next)
        onValueChange(next)
        debouncedSearch(next.trim())
    }

    return (
        <Input
            value={localValue}
            onChange={changeSearch}
            onPressEnter={() => onSearch(localValue.trim())}
            allowClear
            placeholder={placeholder}
            prefix={<SearchOutlined className="text-[#999999]"/>}
            className={'h-[48px] max-w-[53vw] flex items-center justify-center !bg-[#F3F3F3] !border-0 !shadow-none !rounded-[8px] gap-[8px] py-[12px] px-[20px]'}
            styles={{
                input: {
                    background: 'transparent',
                    height: 24,
                },
            }}
        />
    )
}

