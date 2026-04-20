import React from 'react'
import { Alert, Container } from 'react-bootstrap'

const ErrorMessage = ({ message }) => (
  <Container className="py-4">
    <Alert variant="danger">{message}</Alert>
  </Container>
)

export default ErrorMessage
