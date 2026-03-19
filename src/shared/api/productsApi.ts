import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'

export type Product = {
    id: number
    title: string
    description: string
    category: string
    price: number
    rating: number
    brand: string
    sku: string
    thumbnail?: string | null
}

export type ProductsResponse = {
    products: Product[]
    total: number
    skip: number
    limit: number
}

export const productsApi = createApi({
    reducerPath: 'productsApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://dummyjson.com',
    }),
    endpoints: (builder) => ({
        getProducts: builder.query<
            ProductsResponse,
            { search: string; limit: number; skip: number; sortBy?: string | null; order?: 'asc' | 'desc' }
        >({
            query: ({search, limit, skip, sortBy, order}) => {
                const params = new URLSearchParams()
                params.set('limit', String(limit))
                params.set('skip', String(skip))
                if (sortBy && order) {
                    params.set('sortBy', sortBy)
                    params.set('order', order)
                }
                const basePath = search ? '/products/search' : '/products'
                if (search) {
                    params.set('q', search)
                }
                return `${basePath}?${params.toString()}`
            },
        }),
    }),
})

export const {useGetProductsQuery} = productsApi

