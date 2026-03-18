import {Button, Space, Typography} from 'antd'
import {EllipsisOutlined, PlusOutlined} from '@ant-design/icons'
import type {ColumnsType} from 'antd/es/table'
import type {Product} from '../../../shared/api/productsApi'
import type {ProductsTableState, SortOrder} from './productsTableSlice'
import {ProductTitleCell} from '../ui/ProductTitleCell'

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
                return <ProductTitleCell record={record} />
            },
        },
        {
            title: 'Вендор',
            dataIndex: 'brand',
            key: 'brand',
        },
        {
            title: 'Артикул',
            dataIndex: 'sku',
            key: 'sku',
        },
        {
            title: 'Оценка',
            dataIndex: 'rating',
            key: 'rating',
            sorter: true,
            sortOrder: sortBy === 'rating' ? (order === 'asc' ? 'ascend' : 'descend') : undefined,
            render: (value: number) =>
                value < 3 ? (
                    <Typography.Text type="danger">{value.toFixed(1)}/5</Typography.Text>
                ) : (
                    <Typography.Text>{value.toFixed(1)}/5</Typography.Text>
                ),
        },
        {
            title: 'Цена, ₽',
            dataIndex: 'price',
            key: 'price',
            sorter: true,
            sortOrder: sortBy === 'price' ? (order === 'asc' ? 'ascend' : 'descend') : undefined,
            render: (value: number) => value.toLocaleString('ru-RU', {minimumFractionDigits: 2}),
        },
        {
            title: '',
            key: 'actions',
            render: () => (
                <Space>
                    <Button
                        type="primary"
                        icon={<PlusOutlined/>}
                        className="!rounded-full !h-[26px] !w-[52px] !flex !items-center !justify-center"
                    />
                    <Button
                        icon={<EllipsisOutlined/>}
                        className="!rounded-full !h-[26px] !w-[26px] !flex !items-center !justify-center !border-0 !bg-gray-100"
                    />
                </Space>
            ),
        },
    ]
}

