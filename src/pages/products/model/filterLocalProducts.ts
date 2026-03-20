import type { Product } from '../../../shared/api/productsApi';

const LOCAL_PRODUCT_SEARCH_FIELDS: Array<keyof Pick<Product, 'title' | 'brand' | 'sku'>> = [
  'title',
  'brand',
  'sku',
];

export const filterLocalProducts = (products: Product[], search: string) => {
  const normalizedSearch = search.trim().toLowerCase();
  if (!normalizedSearch) {
    return products;
  }

  return products.filter((product) =>
    LOCAL_PRODUCT_SEARCH_FIELDS.some((field) =>
      String(product[field]).toLowerCase().includes(normalizedSearch),
    ),
  );
};
