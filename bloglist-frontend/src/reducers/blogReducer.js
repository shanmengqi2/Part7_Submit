import { createSlice } from '@reduxjs/toolkit'
import blogService from '../services/blogs'

const blogSlice = createSlice({
  name: 'blogs',
  initialState: [],
  reducers: {
    setBlogs(state, action) {
      return action.payload.sort((a, b) => b.likes - a.likes)
    },
    appendBlog(state, action) {
      const newState = [...state, action.payload]
      return newState.sort((a, b) => b.likes - a.likes)
    },
    updateBlog(state, action) {
      const id = action.payload.id
      const updatedState = state.map(blog => blog.id !== id ? blog : action.payload)
      return updatedState.sort((a, b) => b.likes - a.likes)
    },
    deleteBlog(state, action) {
      const id = action.payload
      return state.filter(blog => blog.id !== id)
    }
  }
})

export const { setBlogs, appendBlog, updateBlog, deleteBlog } = blogSlice.actions

// actions creaters
export const initializeBlogs = () => {
  return async dispatch => {
    const blogs = await blogService.getAll()
    dispatch(setBlogs(blogs))
  }
}

export const createBlog = (blog) => {
  return async dispatch => {
    const newBlog = await blogService.create(blog)
    dispatch(appendBlog(newBlog))
  }
}

export const likeBlog = (blog) => {
  return async dispatch => {
    const updatedBlog = await blogService.update(blog)
    dispatch(updateBlog(updatedBlog))
  }
}

export const removeBlog = (id) => {
  return async dispatch => {
    await blogService.remove(id)
    dispatch(deleteBlog(id))
  }
}

export const commentBlog = (id, comment) => {
  return async dispatch => {
    const updatedBlog = await blogService.comment(id, comment)
    dispatch(updateBlog(updatedBlog))
  }
}

export default blogSlice.reducer