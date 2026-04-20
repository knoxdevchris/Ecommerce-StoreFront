import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Navbar as BsNavbar, Nav, Container, Button } from 'react-bootstrap'
import { useAuth } from '../../contexts/AuthContext'
import { ROUTES } from '../../constants/routes'

const Navbar = () => {
  const { isAuthenticated, currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate(ROUTES.HOME)
  }

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <BsNavbar.Brand as={Link} to={ROUTES.HOME}>
          StoreFront
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="main-navbar" />
        <BsNavbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={Link} to={ROUTES.HOME}>Home</Nav.Link>
            <Nav.Link as={Link} to={ROUTES.PRODUCTS}>Products</Nav.Link>
            {isAuthenticated && (
              <Nav.Link as={Link} to={ROUTES.CART}>Cart</Nav.Link>
            )}
          </Nav>
          <Nav>
            {isAuthenticated ? (
              <>
                <BsNavbar.Text className="me-3">
                  Welcome, {currentUser?.username}!
                </BsNavbar.Text>
                <Button variant="outline-light" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to={ROUTES.LOGIN}>Login</Nav.Link>
                <Nav.Link as={Link} to={ROUTES.REGISTER}>Register</Nav.Link>
              </>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  )
}

export default Navbar
