import type { ProductsTableState, SortOrder } from './productsTableSlice';

type SorterLike = {
  field?: unknown;
  columnKey?: unknown;
  order?: 'ascend' | 'descend' | null;
};

const sortableKeys: Array<NonNullable<ProductsTableState['sortBy']>> = ['title', 'price', 'rating'];

export const resolveTableSortChange = (
  sorter: SorterLike,
  currentSortBy: ProductsTableState['sortBy'],
): { sortBy: ProductsTableState['sortBy']; order: SortOrder } | null => {
  const rawKey = (sorter.field ?? sorter.columnKey) as string | undefined;
  const normalizedKey = rawKey as NonNullable<ProductsTableState['sortBy']> | undefined;
  const resolvedField: ProductsTableState['sortBy'] =
    normalizedKey && sortableKeys.includes(normalizedKey) ? normalizedKey : currentSortBy;

  if (!resolvedField) {
    return null;
  }

  if (!sorter.order) {
    return { sortBy: null, order: 'asc' };
  }

  const nextOrder: SortOrder = sorter.order === 'ascend' ? 'asc' : 'desc';
  return { sortBy: resolvedField, order: nextOrder };
};
