import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../styles/EventCard.css';

const EventCard = ({ event }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Maps each specific event name to a beautifully tailored, unique matching image
  const getContextualImage = (title) => {
    const cleanTitle = title?.toLowerCase() || '';

    // 1. Live Concert - The Weeknd
    if (cleanTitle.includes('weeknd')) {
      return 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&h=400&fit=crop';
    }
    // 2. Lakers vs Celtics
    if (cleanTitle.includes('lakers') || cleanTitle.includes('celtics')) {
      return 'https://images.unsplash.com/photo-1505666287802-931dc83948e9?w=600&h=400&fit=crop';
    }
    // 3. Hamilton - Broadway Musical
    if (cleanTitle.includes('hamilton')) {
      return 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&h=400&fit=crop';
    }
    // 4. Oppenheimer
    if (cleanTitle.includes('oppenheimer')) {
      return 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&h=400&fit=crop';
    }
    // 5. UFC Championship Fight Night
    if (cleanTitle.includes('ufc') || cleanTitle.includes('fight')) {
      return 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&h=400&fit=crop';
    }
    // 6. The Lion King - Live Theater
    if (cleanTitle.includes('lion king') || cleanTitle.includes('king')) {
      return 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=600&h=400&fit=crop';
    }

    // Default Fallbacks for items whose original URLs are working well (like Taylor Swift or Inception)
    switch (event.category?.toLowerCase()) {
      case 'concert':
        return 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop';
      case 'movie':
        return 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=600&h=400&fit=crop';
      case 'sports':
        return 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&h=400&fit=crop';
      case 'theater':
        return 'https://images.unsplash.com/photo-1533613220915-609f21a91335?w=600&h=400&fit=crop';
      default:
        return 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop';
    }
  };

  return (
    <Card className="event-card">
      <Card.Img
        variant="top"
        src={event.image || getContextualImage(event.title)}
        alt={event.title}
        onError={(e) => {
          e.target.onerror = null; 
          e.target.src = getContextualImage(event.title);
        }}
      />
      <Card.Body>
        <div className="event-category">
          <span className="badge bg-primary">{event.category}</span>
        </div>
        <Card.Title className="mt-2">{event.title}</Card.Title>
        <Card.Text className="text-muted">{event.city}</Card.Text>
        <Card.Text className="event-date">
          📅 {formatDate(event.date)} @ {event.time}
        </Card.Text>
        <Card.Text className="event-location">📍 {event.location}</Card.Text>
        <div className="event-footer">
          <span className="event-price">${event.price}</span>
          <Link to={`/event/${event.id}`}>
            <Button variant="primary" size="sm">
              View Details
            </Button>
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
};

export default EventCard;