import { useRef, useState } from 'react'
// import blogService from '../services/blogs'
import Togglable from './Togglable'
import { useDispatch } from 'react-redux'
import { setNotification } from '../reducers/notificationReducer'
import { Form, Button } from 'react-bootstrap'

const BlogForm = props => {
  const dispatch = useDispatch()

  const [blogTitle, setBlogTitle] = useState('')
  const [blogAuthor, setBlogAuthor] = useState('')
  const [blogUrl, setBlogUrl] = useState('')

  const TogglableRef = useRef()

  const handleCreate = async event => {
    event.preventDefault()
    try {
      props.createBlog({
        title: blogTitle,
        author: blogAuthor,
        url: blogUrl,
      })
      // props.setNotification({
      //   mode: 'success',
      //   message: `a new blog ${blogTitle} by ${blogAuthor} added`,
      // })
      dispatch(setNotification({
        mode: 'success',
        message: `a new blog ${blogTitle} by ${blogAuthor} added`,
      }))
      setBlogAuthor('')
      setBlogTitle('')
      setBlogUrl('')
      TogglableRef.current.toggleVisibility()
    } catch (error) {
      props.setNotification({
        mode: 'error',
        message: error,
      })
    }

    // props.clearNotification()
  }
  return (
    <div className="mb-4">
      <Togglable buttonLabel='Create New Blog' ref={TogglableRef}>
        <h3 className="mb-3">Create New Blog</h3>
        <Form onSubmit={handleCreate}>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              value={blogTitle}
              onChange={({ target }) => setBlogTitle(target.value)}
              placeholder="Enter blog title"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Author</Form.Label>
            <Form.Control
              type="text"
              value={blogAuthor}
              onChange={({ target }) => setBlogAuthor(target.value)}
              placeholder="Enter author name"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>URL</Form.Label>
            <Form.Control
              type="url"
              value={blogUrl}
              onChange={({ target }) => setBlogUrl(target.value)}
              placeholder="Enter blog URL"
              required
            />
          </Form.Group>
          <Button variant="primary" type="submit">
            Create Blog
          </Button>
        </Form>
      </Togglable>
    </div>
  )
}

export default BlogForm
