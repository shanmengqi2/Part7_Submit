import { useState, useEffect } from 'react'
import Blog from './components/Blog'
// import blogService from './services/blogs'
// import loginService from './services/login'
import Notification from './components/Notification'
import BlogForm from './components/BlogForm'
import UserView from './components/UserView'
import BlogsView from './components/BlogsView'

import { useDispatch, useSelector } from 'react-redux'
import { setNotification } from './reducers/notificationReducer'
import { initializeBlogs, createBlog } from './reducers/blogReducer'
import { initializeUser, loginUser, setUser } from './reducers/userReducer'
import { Routes, Route, Link } from 'react-router-dom'
import { Navbar, Nav, Button, Container, Form, Card, Row, Col } from 'react-bootstrap'


const App = () => {
  // const [user, setUser] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const dispatch = useDispatch()
  const blogs = useSelector(state => state.blogs)
  const user = useSelector(state => state.user)
  console.log("usersuseruseruseruser", user)

  // const [notification, setNotification] = useState(null)

  useEffect(() => {
    dispatch(initializeBlogs())
  }, [])

  useEffect(() => {
    // const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    // if (loggedUserJSON) {
    //   const user = JSON.parse(loggedUserJSON)
    //   setUser(user)
    //   blogService.setToken(user.token)
    // }
    dispatch(initializeUser())
  }, [])

  // clear notification message
  const clearNotification = () => {
    setTimeout(() => {
      // setNotification({
      //   ...notification,
      //   message: null,
      // })
      dispatch(setNotification({ message: null }))
    }, 5000)
  }

  // sort blogs by likes
  // const sortedBlogs = blogs.sort((a, b) => b.likes - a.likes)

  const handleLogin = async event => {
    event.preventDefault()
    try {
      // const user = await loginService.login({
      //   username,
      //   password,
      // })
      // window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user))
      // blogService.setToken(user.token)
      // setUser(user)
      const loggedInUser = await dispatch(loginUser({
        username,
        password,
      }))
      // setNotification({
      //   mode: 'success',
      //   message: `${user.name} logged in...`,
      // })
      dispatch(setNotification({
        mode: 'success',
        message: `${loggedInUser.name} logged in...`,
      }))
      setPassword('')
      setUsername('')
    } catch (error) {
      // console.log('login error')
      console.log(error.response.data.error)
      // console.log("errrrrrror", error)
      // setNotification({
      //   mode: 'error',
      //   message: error.response.data.error,
      // })
      dispatch(setNotification({
        mode: 'error',
        message: error.response.data.error,
      }))
    }
    // clearNotification()
    clearNotification()
  }

  const handleLogout = () => {
    console.log('logout!!!')
    window.localStorage.removeItem('loggedBlogappUser')
    // setNotification({
    //   mode: 'success',
    //   message: `${user.name} has logged out...`,
    // })
    dispatch(setNotification({
      mode: 'success',
      message: `${user.name} has logged out...`,
    }))
    // 
    dispatch(setUser(null))
    // clearNotification()
    clearNotification()
  }

  const addBlog = async blogObject => {
    dispatch(createBlog(blogObject))
    clearNotification()
  }

  const NavigationBar = () => (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/">
          BlogApp
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Blogs
            </Nav.Link>
            <Nav.Link as={Link} to="/users">
              Users
            </Nav.Link>
          </Nav>
          <Nav className="ms-auto">
            {user ? (
              <>
                <Navbar.Text className="me-3">
                  Welcome, <strong>{user.name}</strong>
                </Navbar.Text>
                <Button variant="outline-light" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <Navbar.Text>
                Please log in below
              </Navbar.Text>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )



  if (user === null) {
    return (
      <div>
        <NavigationBar />
        <Container>
          <Row className="justify-content-center">
            <Col md={6} lg={4}>
              <Card className="mt-4">
                <Card.Header className="text-center">
                  <h4>Log in to application</h4>
                </Card.Header>
                <Card.Body>
                  <Notification />
                  <Form onSubmit={handleLogin}>
                    <Form.Group className="mb-3">
                      <Form.Label>Username</Form.Label>
                      <Form.Control
                        type="text"
                        value={username}
                        onChange={({ target }) => setUsername(target.value)}
                        placeholder="Enter username"
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        value={password}
                        onChange={({ target }) => setPassword(target.value)}
                        placeholder="Enter password"
                      />
                    </Form.Group>
                    <div className="d-grid">
                      <Button variant="primary" type="submit">
                        Login
                      </Button>
                    </div>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    )
  }
  return (
    <div>
      <NavigationBar />
      <Container>
        <h2 className="mt-4 mb-4">Blogs</h2>
        <Notification />
        {/* <div>
          <span>{user.name} logged in</span>
          <button onClick={handleLogout}>logout</button>
        </div> */}
        <br />
        {/* <BlogForm
          createBlog={addBlog}
        /> */}

        <Routes>
          <Route path="/" element={
            <div>
              <BlogForm createBlog={addBlog} />
              <div>
                {blogs.map(blog => (
                  <Blog
                    key={blog.id}
                    blog={blog}
                    user={user}
                  />
                ))}
              </div>
            </div>
          } />


          {/* <Route path="/" element={<BlogForm createBlog={addBlog} />} /> */}
          <Route path="/users" element={<UserView />} />
          <Route path="/users/:id" element={<UserView />} />
          <Route path='/blogs/:id' element={<BlogsView />} />
        </Routes>
        {/* <UserView /> */}
      </Container>
    </div>
  )
}

export default App
