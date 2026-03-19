import {Button, Space, Typography} from 'antd'
import {EllipsisOutlined, PlusOutlined} from '@ant-design/icons'
import type {ColumnsType} from 'antd/es/table'
import type {Product} from '../../../shared/api/productsApi'
import type {ProductsTableState, SortOrder} from './productsTableSlice'
import {ProductTitleCell} from '../ui/ProductTitleCell'
import {ProductsTableCellText} from '../ui/ProductsTableCellText'

export const getProductsColumns = ({
                                       sortBy,
                                       order,
                                   }: {
    sortBy: ProductsTableState['sortBy']
    order: SortOrder
}): ColumnsType<Product> => {
    return [
        {
            title: 'Наименование',
            dataIndex: 'title',
            key: 'title',
            sorter: true,
            sortOrder: sortBy === 'title' ? (order === 'asc' ? 'ascend' : 'descend') : undefined,
            render: (_: unknown, record: Product) => {
                return <ProductTitleCell record={record}/>
            },
        },
        {
            title: 'Вендор',
            dataIndex: 'brand',
            key: 'brand',
            align: 'center',
            render: (value: string) => (
                <Typography.Text
                    className="block w-full text-center font-openSans font-bold text-[#000000] text-[16px] leading-[16px] tracking-[0]">
                    {value}
                </Typography.Text>
            ),
        },
        {
            title: 'Артикул',
            dataIndex: 'sku',
            key: 'sku',
            align: 'center',
            render: (value: string) => <ProductsTableCellText value={value}/>,
        },
        {
            title: 'Оценка',
            dataIndex: 'rating',
            key: 'rating',
            sorter: true,
            align: 'center',
            sortOrder: sortBy === 'rating' ? (order === 'asc' ? 'ascend' : 'descend') : undefined,
            render: (value: number) => (
                <ProductsTableCellText value={value.toFixed(1)} suffix="/5" isDanger={value < 3}/>
            ),
        },
        {
            title: 'Цена, ₽',
            dataIndex: 'price',
            key: 'price',
            sorter: true,
            align: 'center',
            sortOrder: sortBy === 'price' ? (order === 'asc' ? 'ascend' : 'descend') : undefined,
            render: (value: number) => {
                const formatted = value.toLocaleString('ru-RU', {minimumFractionDigits: 2})
                const [wholePart, decimalPart = '00'] = formatted.split(',')

                return (
                    <ProductsTableCellText
                        value={wholePart}
                        suffix={`,${decimalPart}`}
                        suffixClassName="text-[#9A9A9A]"
                    />
                )
            },
        },
        {
            title: '',
            key: 'actions',
            render: () => (
                <Space size={32}>
                    <Button
                        type="primary"
                        icon={<PlusOutlined/>}
                        className="!rounded-[23px] !h-[26px] !w-[52px] !flex !items-center !justify-center !bg-[#242EDB]"
                    />
                    <Button
                        icon={<EllipsisOutlined/>}
                        className="!rounded-full !h-[26px] !w-[26px]"
                    />
                </Space>
            ),
        },
    ]
}

