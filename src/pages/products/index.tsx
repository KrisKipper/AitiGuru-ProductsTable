import { Button, Input, Modal, Progress, Space, Table, Tag, Typography, message } from 'antd'
import type { ColumnsType, TablePaginationConfig, TableProps } from 'antd/es/table'
import { PlusOutlined } from '@ant-design/icons'
import { useDispatch, useSelector } from 'react-redux'
import { useMemo, useState } from 'react'
import { useGetProductsQuery, type Product } from '../../shared/api/productsApi'
import type { RootState } from '../../app/providers/StoreProvider'
import {
  setPage,
  setPageSize,
  setSearch,
  setSort,
  type SortOrder,
} from '../../features/productsTable/model/productsTableSlice'
import { logout } from '../../entities/auth/model/authSlice'

interface AddProductForm {
  title: string
  price: number
  brand: string
  sku: string
}

const { Search } = Input

export default function ProductsPage() {
  const dispatch = useDispatch()
  const { page, pageSize, search, sortBy, order } = useSelector(
    (state: RootState) => state.productsTable,
  )

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newProducts, setNewProducts] = useState<Product[]>([])
  const [formState, setFormState] = useState<AddProductForm>({
    title: '',
    price: 0,
    brand: '',
    sku: '',
  })

  const skip = (page - 1) * pageSize

  const { data, isFetching } = useGetProductsQuery({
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
    pagination: TablePaginationConfig,
    _filters,
    sorter,
  ) => {
    if (pagination.current && pagination.pageSize) {
      dispatch(setPage(pagination.current))
      dispatch(setPageSize(pagination.pageSize))
    }

    if (!Array.isArray(sorter) && sorter.field && sorter.order) {
      const field = sorter.field as 'price' | 'rating' | 'title'
      const newOrder: SortOrder = sorter.order === 'ascend' ? 'asc' : 'desc'
      dispatch(setSort({ sortBy: field, order: newOrder }))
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
      render: (value: number) => value.toLocaleString('ru-RU', { minimumFractionDigits: 2 }),
    },
    {
      title: '',
      key: 'actions',
      render: () => (
        <Space>
          <Button type="primary" shape="circle" icon={<PlusOutlined />} />
          <Tag>🙂</Tag>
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
    setFormState({ title: '', price: 0, brand: '', sku: '' })
    message.success('Товар добавлен (локально)')
  }

  const handleLogout = () => {
    dispatch(logout())
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fb', padding: 32 }}>
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          background: '#fff',
          borderRadius: 16,
          padding: 24,
          boxShadow: '0 18px 45px rgba(15, 23, 42, 0.06)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <Typography.Title level={3} style={{ margin: 0 }}>
            Товары
          </Typography.Title>
          <Space>
            <Button onClick={handleLogout}>Выйти</Button>
            <Button type="primary" onClick={handleOpenModal}>
              Добавить
            </Button>
          </Space>
        </div>

        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
          <Search
            placeholder="Найти"
            allowClear
            onSearch={handleSearch}
            defaultValue={search}
            style={{ maxWidth: 360 }}
          />
        </div>

        {isFetching ? (
          <div style={{ marginBottom: 8 }}>
            <Progress percent={70} status="active" showInfo={false} />
          </div>
        ) : null}

        <Table<Product>
          rowKey="id"
          columns={columns}
          dataSource={combinedProducts}
          loading={false}
          pagination={{
            current: page,
            pageSize,
            total: data?.total ?? combinedProducts.length,
            showSizeChanger: true,
            position: ['bottomRight'],
          }}
          onChange={handleTableChange}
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
        <Space direction="vertical" style={{ width: '100%' }}>
          <Input
            placeholder="Наименование"
            value={formState.title}
            onChange={(e) => setFormState((prev) => ({ ...prev, title: e.target.value }))}
          />
          <Input
            placeholder="Вендор"
            value={formState.brand}
            onChange={(e) => setFormState((prev) => ({ ...prev, brand: e.target.value }))}
          />
          <Input
            placeholder="Артикул"
            value={formState.sku}
            onChange={(e) => setFormState((prev) => ({ ...prev, sku: e.target.value }))}
          />
          <Input
            placeholder="Цена"
            type="number"
            value={formState.price}
            onChange={(e) =>
              setFormState((prev) => ({ ...prev, price: Number(e.target.value) || 0 }))
            }
          />
        </Space>
      </Modal>
    </div>
  )
}

