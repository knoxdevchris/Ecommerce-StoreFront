import React from 'react'
import { Container, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

const NotFound = () => {
  const navigate = useNavigate()
  return (
    <Container className="text-center py-5">
      <h1 className="display-1">404</h1>
      <p className="lead">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Button variant="primary" onClick={() => navigate(ROUTES.HOME)}>
        Go Home
      </Button>
    </Container>
  )
}

export default NotFound
