import {Button, Flex, Space, Tooltip, Typography} from 'antd'
import {PlusOutlined, ReloadOutlined} from '@ant-design/icons'
import {ProductsTable} from '../../features/productsTable/ui/ProductsTable'
import {Header} from '../../widgets/productsHeader/ui/ProductsHeader'
import {AddProductModal} from '../../features/productsTable/ui/AddProductModal'
import {useProductsPage} from './model/useProductsPage'

const ProductsPage = () => {
    const {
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
    } = useProductsPage()

    return (
        <div className="max-w-full w-full mx-auto">
            <Flex vertical gap={30}>
                <Header search={search} onSearch={handleSearch} onLogout={handleLogout}/>

                <div className={"bg-white p-[30px] flex flex-col gap-[40px]"}>
                    <Flex justify="space-between" align={"center"}>
                        <Typography.Text
                            className="!font-cairo !font-bold !text-[20px] !leading-[20px] !tracking-[0] !text-[#333333]">
                            Все позиции
                        </Typography.Text>
                        <Space>
                            <Tooltip title="Обновить список" placement="topLeft">
                                <Button
                                    onClick={refetchProducts}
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

