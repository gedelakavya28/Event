import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Button, Badge, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/MyBookings.css';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await api.get('/bookings', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBookings(response.data.bookings);
    } catch (error) {
      setError('Failed to load bookings');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await api.delete(`/bookings/${bookingId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBookings(bookings.filter((b) => b.id !== bookingId));
      } catch (error) {
        setError('Failed to cancel booking');
      }
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Confirmed':
        return <Badge bg="success">{status}</Badge>;
      case 'Cancelled':
        return <Badge bg="danger">{status}</Badge>;
      default:
        return <Badge bg="warning">{status}</Badge>;
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US');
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

  return (
    <Container className="py-5">
      <h2 className="mb-4">My Bookings</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      {bookings.length === 0 ? (
        <Alert variant="info">
          No bookings yet.{' '}
          <Button variant="link" onClick={() => navigate('/')}>
            Browse events
          </Button>
        </Alert>
      ) : (
        <div className="table-responsive">
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Tickets</th>
                <th>Total Price</th>
                <th>Status</th>
                <th>Payment Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.event.title}</td>
                  <td>{formatDate(booking.event.date)}</td>
                  <td>{booking.numberOfTickets}</td>
                  <td>${booking.totalPrice.toFixed(2)}</td>
                  <td>{getStatusBadge(booking.status)}</td>
                  <td>
                    <Badge
                      bg={booking.paymentStatus === 'Completed' ? 'success' : 'warning'}
                    >
                      {booking.paymentStatus}
                    </Badge>
                  </td>
                  <td>
                    {booking.status === 'Pending' && (
                      <>
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => navigate(`/checkout/${booking.id}`)}
                          className="me-2"
                        >
                          Pay
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleCancel(booking.id)}
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                    {booking.status === 'Confirmed' && (
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleCancel(booking.id)}
                      >
                        Cancel
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </Container>
  );
};

export default MyBookings;
