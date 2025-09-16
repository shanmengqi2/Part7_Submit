import { Link } from 'react-router-dom'
import { Card, Badge } from 'react-bootstrap'

const Blog = ({ blog }) => {
  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Card.Title as={Link} to={`/blogs/${blog.id}`} className="text-decoration-none">
          {blog.title}
        </Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          by {blog.author}
        </Card.Subtitle>
        <div>
          <Badge bg="secondary" className="me-2">
            {blog.likes} likes
          </Badge>
          <small className="text-muted">
            Click to view details
          </small>
        </div>
      </Card.Body>
    </Card>
  )
}
export default Blog
