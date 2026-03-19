import {Button, Flex, message, Space, Tooltip, Typography} from 'antd'
import {PlusOutlined, ReloadOutlined} from '@ant-design/icons'
import {useDispatch, useSelector} from 'react-redux'
import {useMemo, useState} from 'react'
import {type Product, useGetProductsQuery} from '../../shared/api/productsApi'
import type {RootState} from '../../app/store/store'
import {
    type ProductsTableState,
    setPage,
    setPageSize,
    setSearch,
    setSort,
    type SortOrder,
} from '../../features/productsTable/model/productsTableSlice'
import {ProductsTable} from '../../features/productsTable/ui/ProductsTable'
import {Header} from '../../widgets/productsHeader/ui/ProductsHeader'
import {type AddProductForm, AddProductModal} from '../../features/productsTable/ui/AddProductModal'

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

    const {data, isFetching, refetch} = useGetProductsQuery({
        search,
        limit: pageSize,
        skip,
        sortBy,
        order,
    })

    const combinedProducts = useMemo(() => {
        const base = data?.products ?? []
        const normalizedSearch = search.trim().toLowerCase()
        const filteredNewProducts = normalizedSearch
            ? newProducts.filter((product) => {
                const title = product.title.toLowerCase()
                const brand = product.brand.toLowerCase()
                const sku = product.sku.toLowerCase()
                return title.includes(normalizedSearch) || brand.includes(normalizedSearch) || sku.includes(normalizedSearch)
            })
            : newProducts

        return [...filteredNewProducts, ...base]
    }, [data?.products, newProducts, search])

    const handleSearch = (value: string) => {
        dispatch(setPage(1))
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

    const total = (data?.total ?? 0) + (combinedProducts.length - (data?.products?.length ?? 0))

    const closeModal = () => setIsModalOpen(false);

    const handleSortChange = (newSortBy: ProductsTableState['sortBy'], newOrder: SortOrder) =>
        dispatch(setSort({sortBy: newSortBy, order: newOrder}))

    const handleChangePage = (p: number, ps: number) => {
        dispatch(setPage(p))
        dispatch(setPageSize(ps))
    }

    const refetchProducs = () => void refetch();

    return (
        <div className="max-w-full w-full mx-auto">
            <Flex vertical gap={30}>
                <Header search={search} onSearch={handleSearch}/>

                <div className={"bg-white p-[30px] flex flex-col gap-[40px]"}>
                    <Flex justify="space-between" align={"center"}>
                        <Typography.Text
                            className="!font-cairo !font-bold !text-[20px] !leading-[20px] !tracking-[0] !text-[#333333]">
                            Все позиции
                        </Typography.Text>
                        <Space>
                            <Tooltip title="Обновить список" placement="topLeft">
                                <Button
                                    onClick={refetchProducs}
                                    icon={<ReloadOutlined className="text-[#4B4B4B]"/>}
                                    className="!h-[42px] !w-[42px] !rounded-[8px] !border !border-[#ECECEB] !bg-white !flex !items-center !justify-center !shadow-none"
                                />
                            </Tooltip>
                            <Button
                                type="primary"
                                onClick={handleOpenModal}
                                icon={<PlusOutlined className="text-white"/>}
                                className="!h-[42px] !rounded-[6px] !bg-[#242EDB] !px-[20px] !font-bold !text-[14px] !shadow-none"
                            >
                                Добавить
                            </Button>
                        </Space>
                    </Flex>

                    <ProductsTable
                        products={combinedProducts}
                        total={total}
                        page={page}
                        pageSize={pageSize}
                        search={search}
                        sortBy={sortBy}
                        order={order}
                        isFetching={isFetching}
                        selectedRowKeys={selectedRowKeys}
                        onSelectedRowKeysChange={setSelectedRowKeys}
                        onSortChange={handleSortChange}
                        onPageChange={handleChangePage}
                    />
                </div>
            </Flex>

            <AddProductModal
                open={isModalOpen}
                form={formState}
                onChange={setFormState}
                onOk={handleModalOk}
                onCancel={closeModal}
            />
        </div>
    )
}

export default ProductsPage

