import {Input, Modal, Space} from 'antd'
import type {ChangeEvent} from 'react'

export type AddProductForm = {
    title: string
    price: number
    brand: string
    sku: string
}

type AddProductModalProps = {
    open: boolean
    form: AddProductForm
    onChange: (form: AddProductForm) => void
    onOk: () => void
    onCancel: () => void
}

export const AddProductModal = ({open, form, onChange, onOk, onCancel}: AddProductModalProps) => {
    const handleFieldChange =
        (field: keyof AddProductForm) =>
            (e: ChangeEvent<HTMLInputElement>) => {
                const value = field === 'price' ? Number(e.target.value) || 0 : e.target.value
                onChange({...form, [field]: value})
            };

    const changeTitle = handleFieldChange('title');
    const changeBrand = handleFieldChange('brand');
    const changeSku = handleFieldChange('sku');
    const changePrice = handleFieldChange('price');


    return (
        <Modal
            title="Добавить товар"
            open={open}
            onOk={onOk}
            onCancel={onCancel}
            okText="Сохранить"
            cancelText="Отмена"
        >
            <Space direction="vertical" className="w-full">
                <Input placeholder="Наименование" value={form.title} onChange={changeTitle}/>
                <Input placeholder="Вендор" value={form.brand} onChange={changeBrand}/>
                <Input placeholder="Артикул" value={form.sku} onChange={changeSku}/>
                <Input placeholder="Цена" type="number" value={form.price} onChange={changePrice}/>
            </Space>
        </Modal>
    )
}

