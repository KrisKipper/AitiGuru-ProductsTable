import {Flex, Typography} from 'antd'
import type {Product} from '../../../shared/api/productsApi'
import {translateCategory} from '../../../shared/lib/categoryToRu'

export type ProductTitleCellProps = {
    record: Product
}

export const ProductTitleCell = ({record}: ProductTitleCellProps) => {
    const ruCategory = translateCategory(record.category)

    return (
        <Flex align="center" gap={18}>
            <div className="w-[48px] h-[48px] rounded-[8px] bg-[#C4C4C4] border border-[#ECECEB] overflow-hidden">
                {record.thumbnail && (
                    <img src={record.thumbnail} alt={""} className="w-full h-full object-contain"/>
                )}
            </div>

            <div className="min-w-0">
                <Typography.Text
                    className="block font-cairo font-bold !text-[#222222] text-[16px] leading-[16px] tracking-[0] truncate">
                    {record.title}
                </Typography.Text>
                <Typography.Text
                    className="block font-cairo font-normal !text-[#B2B3B9] text-[14px] leading-[14px] tracking-[0] truncate">
                    {ruCategory}
                </Typography.Text>
            </div>
        </Flex>
    )
}

