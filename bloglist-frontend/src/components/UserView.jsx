import { useEffect, useState } from "react"
import userService from "../services/user"
import { Link, useParams } from "react-router-dom"
import { Table, Card, ListGroup, Badge, Button, Row, Col } from 'react-bootstrap'

const UserView = () => {
  const [users, setUsers] = useState([])
  const [user, setUser] = useState(null)
  // const navigate = useNavigate()


  useEffect(() => {
    userService.getAll().then(users =>
      setUsers(users)
    )
  }, [])

  const id = useParams().id

  useEffect(() => {
    if (id && users.length > 0) {
      const tempUser = users.find(u => u.id === id)
      setUser(tempUser)
    } else if (!id) {
      setUser(null) // 清除用户状态
    }
  }, [id, users])



  if (!id) {
    return (
      <div>
        <Row className="align-items-center mb-4">
          <Col>
            <h2>Users</h2>
          </Col>
          <Col xs="auto">
            <Button as={Link} to="/" variant="outline-primary" size="sm">
              ← Back to Blogs
            </Button>
          </Col>
        </Row>
        <Card>
          <Card.Header>
            <h5 className="mb-0">All Users</h5>
          </Card.Header>
          <Card.Body className="p-0">
            <Table responsive hover className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>User</th>
                  <th className="text-center">Blogs Created</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user =>
                  <tr key={user.id}>
                    <td>
                      <Link
                        to={`/users/${user.id}`}
                        className="text-decoration-none fw-medium"
                      >
                        {user.username}
                      </Link>
                    </td>
                    <td className="text-center">
                      <Badge bg="secondary">{user.blogs.length}</Badge>
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </div>
    )
  } else {
    return (
      <div>
        <Row className="align-items-center mb-4">
          <Col>
            <h2>{user ? `${user.username}'s Blogs` : 'User Blogs'}</h2>
          </Col>
          <Col xs="auto">
            <Button as={Link} to="/users" variant="outline-secondary" size="sm" className="me-2">
              ← Back to Users
            </Button>
            <Button as={Link} to="/" variant="outline-primary" size="sm">
              🏠 Home
            </Button>
          </Col>
        </Row>
        {user && user.blogs ? (
          <Card>
            <Card.Header>
              <h5 className="mb-0">
                Blogs by {user.username}
                <Badge bg="primary" className="ms-2">{user.blogs.length}</Badge>
              </h5>
            </Card.Header>
            <Card.Body className="p-0">
              {user.blogs.length > 0 ? (
                <ListGroup variant="flush">
                  {user.blogs.map(blog =>
                    <ListGroup.Item
                      key={blog.id}
                      className="d-flex justify-content-between align-items-center"
                    >
                      <Link
                        to={`/blogs/${blog.id}`}
                        className="text-decoration-none"
                      >
                        {blog.title}
                      </Link>
                      <Badge bg="secondary">{blog.likes || 0} likes</Badge>
                    </ListGroup.Item>
                  )}
                </ListGroup>
              ) : (
                <Card.Body className="text-center text-muted">
                  <p>This user hasn&apos;t created any blogs yet.</p>
                </Card.Body>
              )}
            </Card.Body>
          </Card>
        ) : (
          <Card>
            <Card.Body className="text-center">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3 text-muted">Loading user data...</p>
            </Card.Body>
          </Card>
        )}
      </div>
    )
  }


  // <div>
  //   <h2>added blogs</h2>
  //   <ul>
  //     {users.blogs.map(blog =>
  //       <li key={blog.id}>{blog.title}</li>
  //     )}
  //   </ul>
  // </div>

}

export default UserView