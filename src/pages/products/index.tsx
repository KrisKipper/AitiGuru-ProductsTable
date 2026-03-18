import {Button, Flex, message, Space, Tooltip, Typography} from 'antd'
import {PlusOutlined, ReloadOutlined} from '@ant-design/icons'
import {useDispatch, useSelector} from 'react-redux'
import {useMemo, useState} from 'react'
import {type Product, useGetProductsQuery} from '../../shared/api/productsApi'
import type {RootState} from '../../app/store/store'
import {setPage, setPageSize, setSearch, setSort, type ProductsTableState, type SortOrder,} from '../../features/productsTable/model/productsTableSlice'
import {logout} from '../../entities/auth/model/authSlice'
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

    const closeModal = () => setIsModalOpen(false);

    const handleSortChange = (newSortBy: ProductsTableState['sortBy'], newOrder: SortOrder) =>
        dispatch(setSort({sortBy: newSortBy, order: newOrder}))

    const handleChangePage = (p: number, ps: number) => {
        dispatch(setPage(p))
        dispatch(setPageSize(ps))
    }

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
                            {/*В макете здесь иконка refresh. В тестовом задании использую её как кнопку выхода;*/}
                            {/*в реальном проекте поведение нужно будет согласовать с заказчиком.*/}
                            <Tooltip title="Выйти из аккаунта" placement="bottom">
                                <Button
                                    onClick={handleLogout}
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

