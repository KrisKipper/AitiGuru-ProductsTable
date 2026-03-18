import {Button, Input, message, Modal, Pagination, Progress, Space, Table, Typography} from 'antd'
import type {ColumnsType, TableProps} from 'antd/es/table'
import {EllipsisOutlined, PlusOutlined} from '@ant-design/icons'
import {useDispatch, useSelector} from 'react-redux'
import {useMemo, useState} from 'react'
import {type Product, useGetProductsQuery} from '../../shared/api/productsApi'
import type {RootState} from '../../app/store/store'
import {
    setPage,
    setPageSize,
    setSearch,
    setSort,
    type SortOrder,
} from '../../features/productsTable/model/productsTableSlice'
import {logout} from '../../entities/auth/model/authSlice'

type AddProductForm = {
    title: string
    price: number
    brand: string
    sku: string
}

interface SearchProps {
    allowClear?: boolean
}

const {Search} = Input

const ProductsPage = () => {
    const dispatch = useDispatch()
    const {page, pageSize, search, sortBy, order} = useSelector(
        (state: RootState) => state.productsTable,
    )

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedRowKeys, setSelectedRowKeys] = useState<Array<number>>([])
    const [newProducts, setNewProducts] = useState<Product[]>([])
    const [formState, setFormState] = useState<AddProductForm>({
        title: '',
        price: 0,
        brand: '',
        sku: '',
    })

    const skip = (page - 1) * pageSize

    const {data, isFetching} = useGetProductsQuery({
        search,
        limit: pageSize,
        skip,
        sortBy,
        order,
    })

    const combinedProducts = useMemo(() => {
        const base = data?.products ?? []
        return [...newProducts, ...base]
    }, [data?.products, newProducts])

    const handleTableChange: TableProps<Product>['onChange'] = (
        _pagination,
        _filters,
        sorter,
    ) => {
        if (!Array.isArray(sorter) && sorter.field && sorter.order) {
            const field = sorter.field as 'price' | 'rating' | 'title'
            const newOrder: SortOrder = sorter.order === 'ascend' ? 'asc' : 'desc'
            dispatch(setSort({sortBy: field, order: newOrder}))
        }
    }

    const columns: ColumnsType<Product> = [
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
    ]

    const handleSearch = (value: string) => {
        dispatch(setSearch(value.trim()))
    }

    const handleOpenModal = () => {
        setIsModalOpen(true)
    }

    const handleModalOk = () => {
        if (!formState.title || !formState.brand || !formState.sku || !formState.price) {
            message.error('Заполните все поля')
            return
        }

        const newProduct: Product = {
            id: Date.now(),
            title: formState.title,
            description: '',
            category: '',
            price: formState.price,
            rating: 5,
            brand: formState.brand,
            sku: formState.sku,
        }

        setNewProducts((prev) => [newProduct, ...prev])
        setIsModalOpen(false)
        setFormState({title: '', price: 0, brand: '', sku: ''})
        message.success('Товар добавлен (локально)')
    }

    const handleLogout = () => {
        dispatch(logout())
    }

    const total = data?.total ?? combinedProducts.length
    const from = total === 0 ? 0 : (page - 1) * pageSize + 1
    const to = Math.min(page * pageSize, total)

    return (
        <div className="max-w-[1200px] mx-auto">
            <div className="bg-[#F5F5F5] rounded-[16px] px-s3 py-s2 flex items-center gap-s3">
                <Typography.Title level={3} className="!m-0 !text-[18px]">
                    Товары
                </Typography.Title>

                <div className="flex-1 flex justify-center">
                    <Search
                        placeholder="Найти"
                        allowClear
                        onSearch={handleSearch}
                        defaultValue={search}
                        className="max-w-[560px]"
                    />
                </div>

                <Space>
                    <Button onClick={handleLogout}>Выйти</Button>
                    <Button type="primary" onClick={handleOpenModal}>
                        Добавить
                    </Button>
                </Space>
            </div>

            <div className="mt-s4 flex items-center justify-between">
                <Typography.Text className="font-semibold">Все позиции</Typography.Text>
                <div/>
            </div>

            {isFetching ? (
                <div className="mt-s2">
                    <Progress percent={70} status="active" showInfo={false}/>
                </div>
            ) : null}

            <Table<Product>
                rowKey="id"
                columns={columns}
                dataSource={combinedProducts}
                loading={false}
                className="products-table mt-s2"
                pagination={false}
                onChange={handleTableChange}
                rowSelection={{
                    selectedRowKeys,
                    onChange: (keys) => setSelectedRowKeys(keys as Array<number>),
                    columnWidth: 44,
                }}
                rowClassName={(record) =>
                    selectedRowKeys.includes(record.id) ? 'products-row-selected' : ''
                }
            />

            <div className="mt-s3 flex items-center justify-between">
                <Typography.Text className="text-gray-400">
                    Показано {from}-{to} из {total}
                </Typography.Text>

                <Pagination
                    current={page}
                    pageSize={pageSize}
                    total={total}
                    showSizeChanger
                    onChange={(p, ps) => {
                        dispatch(setPage(p))
                        dispatch(setPageSize(ps))
                    }}
                />
            </div>
            <Modal
                title="Добавить товар"
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={() => setIsModalOpen(false)}
                okText="Сохранить"
                cancelText="Отмена"
            >
                <Space direction="vertical" className="w-full">
                    <Input
                        placeholder="Наименование"
                        value={formState.title}
                        onChange={(e) => setFormState((prev) => ({...prev, title: e.target.value}))}
                    />
                    <Input
                        placeholder="Вендор"
                        value={formState.brand}
                        onChange={(e) => setFormState((prev) => ({...prev, brand: e.target.value}))}
                    />
                    <Input
                        placeholder="Артикул"
                        value={formState.sku}
                        onChange={(e) => setFormState((prev) => ({...prev, sku: e.target.value}))}
                    />
                    <Input
                        placeholder="Цена"
                        type="number"
                        value={formState.price}
                        onChange={(e) =>
                            setFormState((prev) => ({...prev, price: Number(e.target.value) || 0}))
                        }
                    />
                </Space>
            </Modal>
        </div>
    )
}

export default ProductsPage

