import { Link, useParams, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { likeBlog, removeBlog, commentBlog } from '../reducers/blogReducer'
import { useDispatch } from 'react-redux'
import { Card, Button, Badge, Form, ListGroup, Alert, Row, Col } from 'react-bootstrap'

const BlogsView = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const id = useParams().id
  const blog = useSelector(state => state.blogs.find(blog => blog.id === id))
  const user = useSelector(state => state.user)

  const handleDelete = async event => {
    event.stopPropagation()
    const confirmed = window.confirm(`Remove blog ${blog.title} by ${blog.author}`)
    if (confirmed) {
      try {
        // await blogService.remove(blog.id)
        dispatch(removeBlog(blog.id))
        console.log('blog removed')
        navigate('/')
        // Update the parent component's state immediately
        // deleteBlog(blog.id)
      } catch (error) {
        console.log(error)
      }
    }
  }
  const handleLike = async () => {
    const updatedBlog = {
      ...blog,
      likes: blog.likes + 1,
    }

    try {
      // const res = await blogService.update(updatedBlog)
      dispatch(likeBlog(updatedBlog))
      // console.log('likes updated', res)
      // Update the parent component's state immediately
      // updateBlog(res)
    } catch (error) {
      console.log(error)
    }
  }

  const addComment = async (event) => {
    event.preventDefault()
    const comment = {
      comment: event.target.comment.value
    }
    dispatch(commentBlog(blog.id, comment))
  }


  const CommentShow = () => {
    return (
      <Card className="mt-4">
        <Card.Header>
          <h5 className="mb-0">Comments</h5>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={addComment} className="mb-3">
            <Row>
              <Col sm={9}>
                <Form.Control
                  type="text"
                  name="comment"
                  placeholder="Add a comment..."
                  required
                />
              </Col>
              <Col sm={3}>
                <Button variant="outline-primary" type="submit" className="w-100">
                  Add Comment
                </Button>
              </Col>
            </Row>
          </Form>
          {blog.comments && blog.comments.length > 0 ? (
            <ListGroup variant="flush">
              {blog.comments.map((item, index) => (
                <ListGroup.Item key={index}>{item}</ListGroup.Item>
              ))}
            </ListGroup>
          ) : (
            <p className="text-muted">No comments yet.</p>
          )}
        </Card.Body>
      </Card>
    )
  }
  if (!user) {
    return (
      <Alert variant="warning" className="text-center">
        <Alert.Heading>Authentication Required</Alert.Heading>
        <p>Please log in to view blog details.</p>
        <Button as={Link} to="/" variant="primary">
          Go to Login
        </Button>
      </Alert>
    )
  }

  if (!blog) {
    return (
      <Alert variant="info" className="text-center">
        <Alert.Heading>Loading...</Alert.Heading>
        <p>Please wait while we load the blog details.</p>
        <Button as={Link} to="/" variant="outline-primary">
          Back to Blogs
        </Button>
      </Alert>
    )
  }

  return (
    <div>
      <Card className="mb-4">
        <Card.Header>
          <Row className="align-items-center">
            <Col>
              <h4 className="mb-0">{blog.title}</h4>
              <small className="text-muted">by {blog.author}</small>
            </Col>
            <Col xs="auto">
              <Button as={Link} to="/" variant="outline-secondary" size="sm">
                ← Back to Blogs
              </Button>
            </Col>
          </Row>
        </Card.Header>
        <Card.Body>
          <p className="mb-3">
            <strong>URL:</strong>{' '}
            <a href={blog.url} target="_blank" rel="noopener noreferrer" className="text-decoration-none">
              {blog.url}
            </a>
          </p>
          <div className="d-flex align-items-center gap-3 mb-3">
            <Badge bg="primary" className="fs-6">
              {blog.likes} likes
            </Badge>
            <Button
              variant="outline-success"
              size="sm"
              onClick={handleLike}
              className="likeButton"
            >
              👍 Like
            </Button>
            {(!blog.user || (user.id === blog.user || user.id === blog.user.id)) && (
              <Button
                variant="outline-danger"
                size="sm"
                onClick={handleDelete}
              >
                🗑️ Remove
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>
      <CommentShow />
    </div>
  )
}

export default BlogsView