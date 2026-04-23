import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    loading: false,
    error: null,
  },

  reducers: {
    fetchUsersStart: (state) => {
      state.loading = true;
    },

    fetchUsersSuccess: (state, action) => {
      state.loading = false;
      state.users = action.payload;
    },

    fetchUsersFailure: (state) => {
      state.loading = false;
      state.error = "Error fetching users";
    },

    addUserSuccess: (state, action) => {
      state.users.push(action.payload);
    },

    updateUserSuccess: (state, action) => {
      const index = state.users.findIndex(
        (u) => u.id === action.payload.id
      );
      state.users[index] = action.payload;
    },

    deleteUser: (state, action) => {
      state.users = state.users.filter(
        (u) => u.id !== action.payload
      );
    },
  },
});

export const {
  fetchUsersStart,
  fetchUsersSuccess,
  fetchUsersFailure,
  addUserSuccess,
  updateUserSuccess,
  deleteUser,
} = userSlice.actions;

export default userSlice.reducer;