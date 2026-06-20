import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col md={4} className="mb-4">
            <h5>About EventHub</h5>
            <p>
              EventHub is your ultimate platform for booking tickets to your favorite events.
              From concerts to movies, seminars to sports - find and book all in one place.
            </p>
          </Col>
          <Col md={4} className="mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/#events">Events</a>
              </li>
              <li>
                <a href="/#contact">Contact Us</a>
              </li>
            </ul>
          </Col>
          <Col md={4} className="mb-4">
            <h5>Contact Info</h5>
            <p>Email: support@eventhub.com</p>
            <p>Phone: 1-800-EVENTHUB</p>
            <p>Address: 123 Event St, New York, NY</p>
          </Col>
        </Row>
        <Row>
          <Col className="text-center py-3 border-top">
            <p>&copy; 2024 EventHub. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
