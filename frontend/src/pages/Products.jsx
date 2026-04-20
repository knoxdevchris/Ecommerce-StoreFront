import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap'
import { useAuth } from '../contexts/AuthContext'
import { productService } from '../services/productService'
import { cartService } from '../services/cartService'
import { formatPrice } from '../utils/format'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState(null)
  const { isAuthenticated, currentUser } = useAuth()

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await productService.list()
        if (!cancelled) setProducts(data ?? [])
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load products')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const addToCart = async (productId) => {
    if (!isAuthenticated || !currentUser?.id) {
      setFeedback({ variant: 'warning', text: 'Please log in to add items to your cart.' })
      return
    }
    try {
      await cartService.addItem(currentUser.id, productId, 1)
      setFeedback({ variant: 'success', text: 'Added to cart!' })
    } catch (err) {
      setFeedback({ variant: 'danger', text: err.message || 'Failed to add to cart' })
    }
  }

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} />

  return (
    <Container>
      <h1 className="mb-4">Our Products</h1>

      {feedback && (
        <Alert variant={feedback.variant} dismissible onClose={() => setFeedback(null)}>
          {feedback.text}
        </Alert>
      )}

      {products.length === 0 ? (
        <Alert variant="info">
          No products available at the moment. Please check back later!
        </Alert>
      ) : (
        <Row>
          {products.map((product) => (
            <Col key={product.id} lg={4} md={6} className="mb-4">
              <Card className="h-100">
                <div className="bg-light text-center p-4" style={{ height: '200px' }}>
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                    />
                  ) : (
                    <div className="d-flex align-items-center justify-content-center h-100 text-muted">
                      No Image
                    </div>
                  )}
                </div>
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>{product.description}</Card.Text>
                  <div className="mt-auto">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="h5 text-primary mb-0">{formatPrice(product.price)}</span>
                      <small className="text-muted">Stock: {product.stockQuantity}</small>
                    </div>
                    <Button
                      variant="primary"
                      onClick={() => addToCart(product.id)}
                      className="w-100"
                      disabled={product.stockQuantity <= 0}
                    >
                      {product.stockQuantity <= 0 ? 'Out of Stock' : 'Add to Cart'}
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}

export default Products
