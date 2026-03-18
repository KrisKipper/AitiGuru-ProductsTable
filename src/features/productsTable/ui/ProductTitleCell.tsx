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
                    className="block font-cairo font-bold text-[#202020] text-[14px] leading-[16px] truncate">
                    {record.title}
                </Typography.Text>
                <Typography.Text
                    className="block font-cairo text-[#B5B5B5] text-[12px] leading-[14px] truncate">
                    {ruCategory}
                </Typography.Text>
            </div>
        </Flex>
    )
}

