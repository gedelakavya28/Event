import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import EventCard from '../components/EventCard';
import api from '../services/api';
import '../styles/Home.css';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [city, setCity] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await api.get('/events');
      setEvents(response.data.events);
      setFilteredEvents(response.data.events);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = () => {
    let filtered = events;

    if (category) {
      filtered = filtered.filter((event) => event.category === category);
    }

    if (city) {
      filtered = filtered.filter((event) =>
        event.city.toLowerCase().includes(city.toLowerCase())
      );
    }

    if (search) {
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(search.toLowerCase()) ||
          event.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredEvents(filtered);
  };

  useEffect(() => {
    handleFilter();
  }, [category, city, search]);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Book Your Next Experience</h1>
          <p>Discover and book tickets to concerts, movies, seminars, and more</p>
        </div>
      </section>

      <Container className="py-5">
        <Row className="mb-5">
          <Col md={3}>
            <Form.Group>
              <Form.Label>Search</Form.Label>
              <Form.Control
                type="text"
                placeholder="Event name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group>
              <Form.Label>Category</Form.Label>
              <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">All Categories</option>
                <option value="Concert">Concert</option>
                <option value="Movie">Movie</option>
                <option value="Seminar">Seminar</option>
                <option value="Sports">Sports</option>
                <option value="Theater">Theater</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group>
              <Form.Label>City</Form.Label>
              <Form.Control
                type="text"
                placeholder="City..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col md={3} className="d-flex align-items-end">
            <Button variant="primary" onClick={() => setCategory('')} className="w-100">
              Reset Filters
            </Button>
          </Col>
        </Row>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        ) : (
          <>
            <Row className="mb-3">
              <Col>
                <p className="text-muted">
                  Showing {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''}
                </p>
              </Col>
            </Row>

            {filteredEvents.length > 0 ? (
              <Row>
                {filteredEvents.map((event) => (
                <Col md={6} lg={4} key={event.id} className="mb-4">
                    <EventCard event={event} />
                  </Col>
                ))}
              </Row>
            ) : (
              <div className="text-center py-5">
                <h4>No events found</h4>
                <p className="text-muted">Try adjusting your filters</p>
              </div>
            )}
          </>
        )}
      </Container>
    </div>
  );
};

export default Home;
