import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Spinner, Form, Alert } from 'react-bootstrap';
import api from '../services/api';
import '../styles/EventDetails.css';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [numberOfTickets, setNumberOfTickets] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/events/${id}`);
      setEvent(response.data.event);
    } catch (error) {
      setError('Failed to load event details');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!token) {
      navigate('/auth');
      return;
    }

    if (numberOfTickets < 1 || numberOfTickets > event.availableTickets) {
      setError('Invalid number of tickets');
      return;
    }

    try {
      setError('');
      const response = await api.post(
        '/bookings',
        {
          eventId: id,
          numberOfTickets: parseInt(numberOfTickets),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess('Booking created successfully!');
      setTimeout(() => {
        navigate(`/checkout/${response.data.booking.id}`);
      }, 1500);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create booking');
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

  if (!event) {
    return (
      <Container className="py-5">
        <Alert variant="danger">Event not found</Alert>
      </Container>
    );
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Container className="py-5">
      <Row>
        <Col md={6}>
          <img
            src={event.image || 'https://via.placeholder.com/500x400?text=Event+Image'}
            alt={event.title}
            className="event-detail-image"
          />
        </Col>
        <Col md={6}>
          <div className="event-info">
            <span className="badge bg-primary mb-3">{event.category}</span>
            <h1>{event.title}</h1>

            <div className="event-meta my-3">
              <p>
                <strong>📅 Date:</strong> {formatDate(event.date)}
              </p>
              <p>
                <strong>⏰ Time:</strong> {event.time}
              </p>
              <p>
                <strong>📍 Location:</strong> {event.location}
              </p>
              <p>
                <strong>🏙️ City:</strong> {event.city}
              </p>
            </div>

            <div className="event-price-section">
              <h3>${event.price} per ticket</h3>
              <p className="text-muted">
                {event.availableTickets} tickets available
              </p>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Form.Group className="mb-3">
              <Form.Label>Number of Tickets</Form.Label>
              <Form.Control
                type="number"
                min="1"
                max={event.availableTickets}
                value={numberOfTickets}
                onChange={(e) => setNumberOfTickets(e.target.value)}
              />
            </Form.Group>

            <div className="total-price mb-3">
              <h5>Total: ${(event.price * numberOfTickets).toFixed(2)}</h5>
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={handleBooking}
              disabled={event.availableTickets === 0}
              className="w-100"
            >
              {event.availableTickets === 0 ? 'Sold Out' : 'Book Now'}
            </Button>
          </div>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <h3>About this event</h3>
          <p>{event.description}</p>
        </Col>
      </Row>
    </Container>
  );
};

export default EventDetails;
