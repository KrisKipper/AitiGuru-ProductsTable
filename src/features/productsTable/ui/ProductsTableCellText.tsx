import {Typography} from 'antd'

type ProductsTableCellTextProps = {
    value: string
    isDanger?: boolean
    suffix?: string
    suffixClassName?: string
}

export const ProductsTableCellText = ({
    value,
    isDanger = false,
    suffix,
    suffixClassName = 'text-[#000000]',
}: ProductsTableCellTextProps) => {
    return (
        <Typography.Text className="block w-full text-center font-openSans font-normal text-[16px] leading-[16px] tracking-[0] !text-[#000000]">
            <span className={isDanger ? 'text-[#F11010]' : 'text-[#000000]'}>{value}</span>
            {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
        </Typography.Text>
    )
}

