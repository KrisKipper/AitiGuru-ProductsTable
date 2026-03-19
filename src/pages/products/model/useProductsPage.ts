import {message} from 'antd'
import {useMemo, useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import type {RootState} from '../../../app/store/store'
import {type Product, useGetProductsQuery} from '../../../shared/api/productsApi'
import {logout} from '../../../entities/auth/model/authSlice'
import {
    type ProductsTableState,
    setPage,
    setPageSize,
    setSearch,
    setSort,
    type SortOrder,
} from '../../../features/productsTable/model/productsTableSlice'
import {type AddProductForm} from '../../../features/productsTable/ui/AddProductModal'

const initialFormState: AddProductForm = {
    title: '',
    price: 0,
    brand: '',
    sku: '',
}

export const useProductsPage = () => {
    const dispatch = useDispatch()
    const {page, pageSize, search, sortBy, order} = useSelector(
        (state: RootState) => state.productsTable,
    )
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])
    const [newProducts, setNewProducts] = useState<Product[]>([])
    const [formState, setFormState] = useState<AddProductForm>(initialFormState)

    const skip = (page - 1) * pageSize
    const {data, isFetching, refetch} = useGetProductsQuery({
        search,
        limit: pageSize,
        skip,
        sortBy,
        order,
    })

    const combinedProducts = useMemo(() => {
        const baseProducts = data?.products ?? []
        const normalizedSearch = search.trim().toLowerCase()
        const filteredLocalProducts = normalizedSearch
            ? newProducts.filter((product) => {
                const title = product.title.toLowerCase()
                const brand = product.brand.toLowerCase()
                const sku = product.sku.toLowerCase()
                return title.includes(normalizedSearch) || brand.includes(normalizedSearch) || sku.includes(normalizedSearch)
            })
            : newProducts

        return [...filteredLocalProducts, ...baseProducts]
    }, [data?.products, newProducts, search])

    const total = (data?.total ?? 0) + (combinedProducts.length - (data?.products?.length ?? 0))

    const handleSearch = (value: string) => {
        dispatch(setSearch(value.trim()))
    }

    const handleSortChange = (newSortBy: ProductsTableState['sortBy'], newOrder: SortOrder) => {
        dispatch(setSort({sortBy: newSortBy, order: newOrder}))
    }

    const handleChangePage = (nextPage: number, nextPageSize: number) => {
        dispatch(setPage(nextPage))
        dispatch(setPageSize(nextPageSize))
    }

    const handleOpenModal = () => {
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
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
        setFormState(initialFormState)
        message.success('Товар добавлен (локально)')
    }

    const refetchProducts = () => {
        void refetch()
    }

    const handleLogout = () => {
        dispatch(logout())
    }

    return {
        page,
        pageSize,
        search,
        sortBy,
        order,
        isFetching,
        selectedRowKeys,
        isModalOpen,
        formState,
        combinedProducts,
        total,
        setSelectedRowKeys,
        setFormState,
        handleSearch,
        handleSortChange,
        handleChangePage,
        handleOpenModal,
        handleModalOk,
        closeModal,
        refetchProducts,
        handleLogout,
    }
}

