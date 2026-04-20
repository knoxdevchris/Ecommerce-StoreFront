import React from 'react'
import { Container, Spinner } from 'react-bootstrap'

const LoadingSpinner = ({ label = 'Loading...' }) => (
  <Container className="text-center py-5">
    <Spinner animation="border" role="status">
      <span className="visually-hidden">{label}</span>
    </Spinner>
  </Container>
)

export default LoadingSpinner
