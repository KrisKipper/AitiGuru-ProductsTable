import {Typography} from 'antd'
import {useEffect, useState} from 'react'
import {SearchInput} from '../../../shared/ui/SearchInput'

type ProductsHeaderProps = {
    search: string
    onSearch: (value: string) => void
}

export const Header = ({search, onSearch}: ProductsHeaderProps) => {
    const [value, setValue] = useState(search)

    useEffect(() => {
        setValue(search)
    }, [search])

    return (
        <div className="bg-white px-[30px] py-[26px] flex items-center gap-s3">
            <Typography.Title
                level={3}
                className="!m-0 !font-cairo !font-bold !text-[24px] !leading-[24px] !text-[#202020]"
            >
                Товары
            </Typography.Title>

            <div className="flex-1 flex justify-center">
                <SearchInput value={value} onValueChange={setValue} onSearch={onSearch}/>
            </div>
        </div>
    )
}

