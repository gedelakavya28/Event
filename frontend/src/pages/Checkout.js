import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert, Spinner } from 'react-bootstrap';
import api from '../services/api';
import '../styles/Checkout.css';

const Checkout = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Card');
  const [cardDetails, setCardDetails] = useState({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchBooking();
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      const response = await api.get('/bookings', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const booking = response.data.bookings.find((b) => b.id === parseInt(bookingId));
      if (booking) {
        setBooking(booking);
      } else {
        setError('Booking not found');
      }
    } catch (error) {
      setError('Failed to load booking');
    } finally {
      setLoading(false);
    }
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardDetails({
      ...cardDetails,
      [name]: value,
    });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setError('');

    try {
      await api.post(
        '/payments/process',
        {
          bookingId,
          paymentMethod,
          cardDetails,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert('Payment successful!');
      navigate('/my-bookings');
    } catch (error) {
      setError(error.response?.data?.message || 'Payment failed');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (!booking) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error || 'Booking not found'}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row>
        <Col md={8}>
          <div className="checkout-box">
            <h2>Complete Your Purchase</h2>

            {error && <Alert variant="danger">{error}</Alert>}

            <div className="order-summary mb-4">
              <h5>Order Summary</h5>
              <div className="summary-item">
                <span>{booking.event.title}</span>
                <span>${booking.totalPrice.toFixed(2)}</span>
              </div>
              <div className="summary-item">
                <span>{booking.numberOfTickets} Ticket(s)</span>
                <span>${(booking.totalPrice / booking.numberOfTickets).toFixed(2)} each</span>
              </div>
            </div>

            <Form onSubmit={handlePayment}>
              <Form.Group className="mb-3">
                <Form.Label>Payment Method</Form.Label>
                <Form.Select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="Card">Credit/Debit Card</option>
                  <option value="PayPal">PayPal</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </Form.Select>
              </Form.Group>

              {paymentMethod === 'Card' && (
                <>
                  <Form.Group className="mb-3">
                    <Form.Label>Cardholder Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="cardholderName"
                      placeholder="John Doe"
                      value={cardDetails.cardholderName}
                      onChange={handleCardChange}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Card Number</Form.Label>
                    <Form.Control
                      type="text"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={cardDetails.cardNumber}
                      onChange={handleCardChange}
                      maxLength="19"
                      required
                    />
                  </Form.Group>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Expiry Date</Form.Label>
                        <Form.Control
                          type="text"
                          name="expiryDate"
                          placeholder="MM/YY"
                          value={cardDetails.expiryDate}
                          onChange={handleCardChange}
                          maxLength="5"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>CVV</Form.Label>
                        <Form.Control
                          type="text"
                          name="cvv"
                          placeholder="123"
                          value={cardDetails.cvv}
                          onChange={handleCardChange}
                          maxLength="3"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </>
              )}

              <div className="total-amount mb-4">
                <h4>Total: ${booking.totalPrice.toFixed(2)}</h4>
              </div>

              <Button
                variant="primary"
                type="submit"
                size="lg"
                disabled={processing}
                className="w-100"
              >
                {processing ? 'Processing...' : 'Complete Payment'}
              </Button>
            </Form>
          </div>
        </Col>

        <Col md={4}>
          <div className="order-details">
            <h5>Event Details</h5>
            <p>
              <strong>Event:</strong> {booking.event.title}
            </p>
            <p>
              <strong>Date:</strong>{' '}
              {new Date(booking.event.date).toLocaleDateString()}
            </p>
            <p>
              <strong>Time:</strong> {booking.event.time}
            </p>
            <p>
              <strong>Location:</strong> {booking.event.location}
            </p>
            <p>
              <strong>Tickets:</strong> {booking.numberOfTickets}
            </p>
            <hr />
            <h5>Total Amount</h5>
            <h3>${booking.totalPrice.toFixed(2)}</h3>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;
