import React from 'react'
import { Alert, Button, Container } from 'react-bootstrap'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Unhandled UI error:', error, info)
  }

  handleReset = () => {
    this.setState({ error: null })
  }

  render() {
    if (this.state.error) {
      return (
        <Container className="py-5">
          <Alert variant="danger">
            <Alert.Heading>Something went wrong</Alert.Heading>
            <p className="mb-3">{this.state.error.message || 'An unexpected error occurred.'}</p>
            <Button variant="outline-danger" onClick={this.handleReset}>
              Try again
            </Button>
          </Alert>
        </Container>
      )
    }
    return this.props.children
  }
}
