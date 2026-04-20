import React, { useCallback, useEffect, useState } from 'react'
import { Container, Row, Col, Card, Button, Alert, ListGroup } from 'react-bootstrap'
import { useAuth } from '../contexts/AuthContext'
import { cartService } from '../services/cartService'
import { productService } from '../services/productService'
import { formatPrice } from '../utils/format'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'

const Cart = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { currentUser } = useAuth()

  const loadCart = useCallback(async () => {
    if (!currentUser?.id) return
    setLoading(true)
    setError('')
    try {
      const cartItems = await cartService.getForUser(currentUser.id)
      // Hydrate with product details so totals and rendering are accurate.
      const hydrated = await Promise.all(
        (cartItems ?? []).map(async (item) => {
          try {
            const product = await productService.getById(item.productId)
            return { ...item, product }
          } catch {
            return { ...item, product: null }
          }
        })
      )
      setItems(hydrated)
    } catch (err) {
      setError(err.message || 'Failed to load cart')
    } finally {
      setLoading(false)
    }
  }, [currentUser?.id])

  useEffect(() => {
    loadCart()
  }, [loadCart])

  const removeFromCart = async (cartItemId) => {
    try {
      await cartService.remove(cartItemId)
      await loadCart()
    } catch (err) {
      setError(err.message || 'Failed to remove item')
    }
  }

  const subtotal = items.reduce((sum, item) => {
    const price = Number(item.product?.price ?? 0)
    const qty = Number(item.quantity ?? 0)
    return sum + price * qty
  }, 0)

  const checkout = () => {
    // Stub — wire up to OrderService once a checkout flow exists.
    alert('Checkout functionality coming soon!')
  }

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage message={error} />

  return (
    <Container>
      <h1 className="mb-4">Shopping Cart</h1>

      {items.length === 0 ? (
        <Alert variant="info">
          Your cart is empty. <a href="/products">Start shopping</a> to add items!
        </Alert>
      ) : (
        <Row>
          <Col lg={8}>
            <Card>
              <Card.Header>
                <h4>Cart Items ({items.length})</h4>
              </Card.Header>
              <Card.Body>
                <ListGroup variant="flush">
                  {items.map((item) => (
                    <ListGroup.Item
                      key={item.id}
                      className="d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <strong>{item.product?.name ?? `Product #${item.productId}`}</strong>
                        <br />
                        <small className="text-muted">
                          {formatPrice(item.product?.price ?? 0)} × {item.quantity}
                        </small>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <strong>
                          {formatPrice((Number(item.product?.price) || 0) * item.quantity)}
                        </strong>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </Button>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card>
              <Card.Header>
                <h4>Order Summary</h4>
              </Card.Header>
              <Card.Body>
                <div className="d-flex justify-content-between mb-2">
                  <span>Items:</span>
                  <span>{items.length}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <strong>Subtotal:</strong>
                  <strong className="text-primary">{formatPrice(subtotal)}</strong>
                </div>
                <Button variant="primary" size="lg" className="w-100" onClick={checkout}>
                  Proceed to Checkout
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  )
}

export default Cart
