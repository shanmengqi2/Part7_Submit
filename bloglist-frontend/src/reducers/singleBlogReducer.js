import { createSlice } from "@reduxjs/toolkit";

export const singleBlogSlice = createSlice({
  name: "singleBlog",
  initialState: {
    singleBlog: {},
  },
  reducers: {
    setSingleBlog: (state, action) => {
      state.singleBlog = action.payload;
    },
  },
});

export const { setSingleBlog } = singleBlogSlice.actions;
export default singleBlogSlice.reducer;