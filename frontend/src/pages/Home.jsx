import React from 'react'
import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../constants/routes'

const FEATURES = [
  { icon: '🚚', title: 'Fast Shipping', text: 'Reliable delivery on every order.' },
  { icon: '⭐', title: 'Quality Products', text: 'Curated selection from trusted brands.' },
  { icon: '🔒', title: 'Secure Checkout', text: 'Your payment details stay protected.' },
]

const Home = () => {
  const navigate = useNavigate()

  return (
    <Container>
      <Row className="text-center mb-5">
        <Col>
          <div className="bg-primary text-white p-5 rounded">
            <h1 className="display-4 mb-3">Welcome to StoreFront</h1>
            <p className="lead mb-4">Your one-stop shop for everything you need</p>
            <Button variant="light" size="lg" onClick={() => navigate(ROUTES.PRODUCTS)}>
              Shop Now
            </Button>
          </div>
        </Col>
      </Row>

      <Row className="mb-5 justify-content-center">
        {FEATURES.map((f) => (
          <Col md={4} key={f.title} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <Card.Title>
                  {f.icon} {f.title}
                </Card.Title>
                <Card.Text>{f.text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="text-center">
        <Col>
          <Card className="bg-light">
            <Card.Body className="p-5">
              <h2>Ready to Start Shopping?</h2>
              <p className="lead mb-4">
                Browse our extensive collection of products and find exactly what you need.
              </p>
              <Button variant="primary" size="lg" onClick={() => navigate(ROUTES.PRODUCTS)}>
                View Products
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Home
