# Event Booking System - MERN Stack

A full-stack web application for booking tickets to various events like concerts, movies, and seminars. Built with the MERN stack (MongoDB, Express, React, Node.js).

## 🎯 Features

### User Features
- **User Authentication**: Register, login, and manage user profiles
- **Browse Events**: View all available events with filtering options
- **Event Details**: Get detailed information about each event
- **Book Tickets**: Reserve tickets for desired events
- **Manage Bookings**: View, update, and cancel bookings
- **Payment Gateway**: Secure payment processing with Stripe integration
- **User Dashboard**: Manage profile information and view booking history

### Event Management
- **Event Listings**: Display all events with category filters
- **Search & Filter**: Search events by name, filter by category and city
- **Event Details**: Comprehensive event information with images
- **Ticket Availability**: Real-time ticket availability tracking

## 🏗️ Project Structure

```
Event/
├── backend/
│   ├── models/           # MongoDB schemas
│   ├── controllers/      # Business logic
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth & error handling
│   ├── config/          # Database configuration
│   ├── server.js        # Express server
│   ├── package.json
│   └── .env            # Environment variables
│
└── frontend/
    ├── public/          # Static files
    ├── src/
    │   ├── components/  # React components
    │   ├── pages/       # Page components
    │   ├── services/    # API calls
    │   ├── styles/      # CSS files
    │   ├── App.js       # Main component
    │   └── index.js     # React entry point
    ├── package.json
    └── .env            # Environment variables
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
Create a `.env` file with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/event-booking
JWT_SECRET=your_jwt_secret_key_here
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLIC_KEY=your_stripe_public_key
NODE_ENV=development
```

4. **Start the server**
```bash
npm start
```
or for development with auto-reload:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
Create a `.env` file with:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. **Start the development server**
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event details
- `POST /api/events` - Create event (authenticated)
- `PUT /api/events/:id` - Update event (authenticated)
- `DELETE /api/events/:id` - Delete event (authenticated)

### Bookings
- `GET /api/bookings` - Get user bookings (authenticated)
- `POST /api/bookings` - Create booking (authenticated)
- `PUT /api/bookings/:id` - Update booking status (authenticated)
- `DELETE /api/bookings/:id` - Cancel booking (authenticated)

### Payments
- `POST /api/payments/intent` - Create payment intent (authenticated)
- `POST /api/payments/process` - Process payment (authenticated)
- `GET /api/payments/history` - Get payment history (authenticated)

### Users
- `GET /api/users/profile` - Get user profile (authenticated)
- `PUT /api/users/profile` - Update user profile (authenticated)

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Stripe** - Payment processing
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Bootstrap** - Responsive CSS framework
- **React Bootstrap** - Bootstrap components
- **Axios** - HTTP client
- **Stripe.js** - Payment integration

## 📱 Features in Detail

### Authentication System
- Secure password hashing with bcryptjs
- JWT-based token authentication
- Token stored in localStorage
- Auto-logout on token expiration

### Event Management
- Create, read, update, and delete events
- Real-time ticket availability
- Event categorization (Concert, Movie, Seminar, Sports, Theater)
- Event search and filtering
- Event ratings and reviews

### Booking System
- Simple ticket selection
- Real-time inventory management
- Booking status tracking (Pending, Confirmed, Cancelled)
- Automatic ticket reduction on confirmation

### Payment Processing
- Stripe integration for secure payments
- Multiple payment methods support (Card, PayPal, Bank Transfer)
- Payment status tracking
- Transaction history

## 🔐 Security Features

- Password encryption with bcryptjs
- JWT token-based authentication
- Protected API routes
- CORS enabled for frontend
- Input validation
- Error handling middleware

## 📝 Sample Data

To get started, you can create events using the API:

```json
{
  "title": "Live Concert 2024",
  "description": "Amazing concert with top artists",
  "category": "Concert",
  "date": "2024-12-15",
  "time": "19:00",
  "location": "Madison Square Garden",
  "city": "New York",
  "totalTickets": 1000,
  "price": 75.99
}
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB service is running
- Check `MONGODB_URI` in `.env` file
- For MongoDB Atlas, ensure IP whitelist includes your machine

### Port Already in Use
- Change `PORT` in backend `.env`
- Update `proxy` in frontend `package.json`

### CORS Errors
- Ensure backend CORS is configured
- Check API URL in frontend `.env`
- Verify endpoints are correctly prefixed with `/api`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For support, email support@eventhub.com or open an issue in the repository.

---

**Happy Coding! 🎉**
