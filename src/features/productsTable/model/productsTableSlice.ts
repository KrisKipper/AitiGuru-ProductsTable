import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type SortOrder = 'asc' | 'desc';

export type ProductsTableState = {
  page: number;
  pageSize: number;
  search: string;
  sortBy: 'price' | 'rating' | 'title' | null;
  order: SortOrder;
};

const initialState: ProductsTableState = {
  page: 1,
  pageSize: 10,
  search: '',
  sortBy: null,
  order: 'asc',
};

export const productsTableSlice = createSlice({
  name: 'productsTable',
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 1;
    },
    setSort(
      state,
      action: PayloadAction<{ sortBy: ProductsTableState['sortBy']; order: SortOrder }>,
    ) {
      state.sortBy = action.payload.sortBy;
      state.order = action.payload.order;
    },
  },
});

export const { setPage, setPageSize, setSearch, setSort } = productsTableSlice.actions;
export const productsTableReducer = productsTableSlice.reducer;
