import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filters",
  initialState: {
    search: "",
    sortBy: "",
    gender: "all",
    company: "all",
    fruit: "all",
    ageRange: "all",
    status: "all",
  },

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setSort: (state, action) => {
      state.sortBy = action.payload;
    },

    setFilter: (state, action) => {
      return { ...state, ...action.payload };
    },

    resetFilters: () => ({
      search: "",
      sortBy: "",
      gender: "all",
      company: "all",
      fruit: "all",
      ageRange: "all",
      status: "all",
    }),
  },
});

export const { setSearch, setSort, setFilter, resetFilters } =
  filterSlice.actions;

export default filterSlice.reducer;
