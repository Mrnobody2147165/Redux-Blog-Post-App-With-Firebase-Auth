import { createSlice } from "@reduxjs/toolkit";

const initialState = { value: localStorage.getItem('theme') ? JSON.parse(localStorage.getItem('theme')) : [] };

const ThemeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.value = state.value === "dark" ? "light" : "dark";
      localStorage.setItem('theme', JSON.stringify(state.value));
    },
  },
});

export const { toggleTheme } = ThemeSlice.actions;
export default ThemeSlice.reducer;