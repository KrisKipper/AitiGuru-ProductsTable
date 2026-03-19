import {Button, Tooltip, Typography} from 'antd'
import {LogoutOutlined} from '@ant-design/icons'
import {useEffect, useState} from 'react'
import {SearchInput} from '../../../shared/ui/SearchInput'

type ProductsHeaderProps = {
    search: string
    onSearch: (value: string) => void
    onLogout: () => void
}

export const Header = ({search, onSearch, onLogout}: ProductsHeaderProps) => {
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

            {/*На макете отсутствовала кнопка выхода, очень ее не хватало. В рамках работы уточнила бы у заказчика, для тестового решила не уточнять*/}
            <Tooltip title="Выйти из аккаунта" placement="left">
                <Button
                    onClick={onLogout}
                    icon={<LogoutOutlined className="text-[#4B4B4B]"/>}
                    className="!h-[42px] !w-[42px] !rounded-[8px] !border !border-[#ECECEB] !bg-white !flex !items-center !justify-center !shadow-none"
                />
            </Tooltip>
        </div>
    )
}

