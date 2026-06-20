# Event Booking System - MERN Stack with MySQL

A full-stack web application for booking tickets to various events like concerts, movies, and seminars. Built with React, Node.js, Express.js, and MySQL.

## 🎯 Features

### User Features

* User Authentication: Register, login, and manage user profiles
* Browse Events: View all available events with filtering options
* Event Details: Get detailed information about each event
* Book Tickets: Reserve tickets for desired events
* Manage Bookings: View, update, and cancel bookings
* Payment Gateway: Secure payment processing with Stripe integration
* User Dashboard: Manage profile information and view booking history

### Event Management

* Event Listings: Display all events with category filters
* Search & Filter: Search events by name, filter by category and city
* Event Details: Comprehensive event information with images
* Ticket Availability: Real-time ticket availability tracking

## 🏗️ Project Structure

```text
Event/
├── backend/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── styles/
    │   ├── App.js
    │   └── index.js
    ├── package.json
    └── .env
```

## 🚀 Getting Started

### Prerequisites

* Node.js (v14 or higher)
* MySQL Server (v8.0 or higher)
* npm or yarn

### Backend Setup

1. Navigate to backend directory

```bash
cd backend
```

2. Install dependencies

```bash
npm install
```

3. Create a MySQL database

```sql
CREATE DATABASE event_booking;
```

4. Configure environment variables

Create a `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=event_booking
JWT_SECRET=your_jwt_secret_key_here
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLIC_KEY=your_stripe_public_key
NODE_ENV=development
```

5. Start the server

```bash
npm start
```

or

```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory

```bash
cd frontend
```

2. Install dependencies

```bash
npm install
```

3. Configure environment variables

```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server

```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 🛠️ Technology Stack

### Backend

* Node.js
* Express.js
* MySQL
* mysql2 / Sequelize (or your ORM)
* JWT Authentication
* Stripe
* bcryptjs
* CORS

### Frontend

* React
* React Router
* Bootstrap
* React Bootstrap
* Axios
* Stripe.js

## 🔐 Security Features

* Password hashing using bcryptjs
* JWT authentication
* Protected routes
* Input validation
* Error handling middleware
* Secure database queries using parameterized statements

## 🐛 Troubleshooting

### MySQL Connection Error

* Ensure MySQL service is running
* Verify database credentials in `.env`
* Confirm the database exists
* Check firewall and port configuration (default: 3306)

### Port Already in Use

* Change `PORT` in backend `.env`
* Update frontend API URL if necessary

### CORS Errors

* Ensure backend CORS configuration is correct
* Verify frontend API URL
* Confirm all endpoints use the `/api` prefix

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For support, open an issue in the repository.

---

Happy Coding! 🎉
