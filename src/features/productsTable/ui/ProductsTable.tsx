import {Button, Flex, Pagination, Progress, Space, Table, Typography} from 'antd'
import type {ColumnsType, TableProps} from 'antd/es/table'
import {EllipsisOutlined, PlusOutlined} from '@ant-design/icons'
import {useMemo} from 'react'
import type {Product} from '../../../shared/api/productsApi'
import type {ProductsTableState, SortOrder} from '../model/productsTableSlice'

type ProductsTableProps = {
    products: Product[]
    total: number
    page: number
    pageSize: number
    search: string
    sortBy: ProductsTableState['sortBy']
    order: SortOrder
    isFetching: boolean
    selectedRowKeys: number[]
    onSelectedRowKeysChange: (keys: number[]) => void
    onSortChange: (sortBy: ProductsTableState['sortBy'], order: SortOrder) => void
    onPageChange: (page: number, pageSize: number) => void
}

export const ProductsTable = ({
                                  products,
                                  total,
                                  page,
                                  pageSize,
                                  sortBy,
                                  order,
                                  isFetching,
                                  selectedRowKeys,
                                  onSelectedRowKeysChange,
                                  onSortChange,
                                  onPageChange,
                              }: ProductsTableProps) => {
    const columns: ColumnsType<Product> = useMemo(
        () => [
            {
                title: 'Наименование',
                dataIndex: 'title',
                key: 'title',
                sorter: true,
                sortOrder: sortBy === 'title' ? (order === 'asc' ? 'ascend' : 'descend') : undefined,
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
        ],
        [order, sortBy],
    )

    const from = total === 0 ? 0 : (page - 1) * pageSize + 1
    const to = Math.min(page * pageSize, total)

    const handleTableChange: TableProps<Product>['onChange'] = (_pagination, _filters, sorter) => {
        if (!Array.isArray(sorter) && sorter.field && sorter.order) {
            const field = sorter.field as ProductsTableState['sortBy']
            const newOrder: SortOrder = sorter.order === 'ascend' ? 'asc' : 'desc'
            onSortChange(field, newOrder)
        }
    }

    return (
        <>
            {isFetching ? (
                    <div className="m-auto">
                        <Progress percent={70} status="active" showInfo={false}/>
                    </div>
                ) :
                <Flex vertical gap={40}>
                    <Table<Product>
                        rowKey="id"
                        columns={columns}
                        dataSource={products}
                        loading={false}
                        className="products-table mt-s2"
                        pagination={false}
                        onChange={handleTableChange}
                        rowSelection={{
                            selectedRowKeys,
                            onChange: (keys) => onSelectedRowKeysChange(keys as number[]),
                            columnWidth: 44,
                        }}
                        rowClassName={(record) => (selectedRowKeys.includes(record.id) ? 'products-row-selected' : '')}
                    />
                    <Flex justify={"space-between"} align={"center"}>
                        <Typography.Text className="!font-roboto !text-[18px] !leading-[18px] !text-[#969B9F]">
                            Показано{' '}
                            <span className="!text-[#333333]"> {from}-{to} </span>
                            {' '}из {' '}
                            <span className="!text-[#333333]">{total}</span>
                        </Typography.Text>

                        <Pagination
                            current={page}
                            pageSize={pageSize}
                            total={total}
                            showSizeChanger={false}
                            onChange={onPageChange}
                        />
                    </Flex>
                </Flex>
            }
        </>
    )
}

