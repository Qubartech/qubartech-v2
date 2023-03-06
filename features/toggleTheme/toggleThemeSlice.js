import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme: "dark",
};

export const toggleThemeSlice = createSlice({
  name: "toggleTheme",
  initialState,
  reducers: {
    theme: (state, payload) => {
      state.value = payload.theme;
    },
  },
});

export default toggleThemeSlice.reducer;
