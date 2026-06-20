require('dotenv').config();
const sequelize = require('./config/database');
const Event = require('./models/Event');
const User = require('./models/User');

// Sample organizer user
const organizerData = {
  firstName: 'EventHub',
  lastName: 'Admin',
  email: 'admin@eventhub.com',
  password: 'Admin@123456',
  phone: '1-800-EVENTHUB',
};

// Sample events with good image URLs
const eventsData = [
  {
    title: 'Live Concert - The Weeknd',
    description:
      'Experience an unforgettable evening with The Weeknd performing his greatest hits and new releases. World-class production with stunning visuals and state-of-the-art sound system.',
    category: 'Concert',
    date: new Date('2024-12-15'),
    time: '19:00',
    location: 'Madison Square Garden',
    city: 'New York',
    state: 'NY',
    image:
      'https://images.unsplash.com/photo-1540575467063-178cb50ee898?w=500&h=400&fit=crop',
    totalTickets: 5000,
    price: 150.0,
  },
  {
    title: 'Inception - IMAX Experience',
    description:
      'Relive the mind-bending masterpiece Inception in IMAX format. A spectacular sci-fi thriller that will keep you on the edge of your seat with stunning visuals and an incredible plot.',
    category: 'Movie',
    date: new Date('2024-12-16'),
    time: '18:30',
    location: 'AMC Empire 25',
    city: 'New York',
    state: 'NY',
    image:
      'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=500&h=400&fit=crop',
    totalTickets: 200,
    price: 18.99,
  },
  {
    title: 'Tech Innovation Summit 2024',
    description:
      'Join industry leaders and innovators for 2 days of insightful talks, networking sessions, and hands-on workshops on AI, blockchain, and cloud computing technologies.',
    category: 'Seminar',
    date: new Date('2024-12-20'),
    time: '09:00',
    location: 'San Francisco Convention Center',
    city: 'San Francisco',
    state: 'CA',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop',
    totalTickets: 1000,
    price: 299.0,
  },
  {
    title: 'Lakers vs Celtics - NBA Championship',
    description:
      'Watch the most anticipated NBA championship game of the season. High-energy basketball with the best players in the world competing for glory.',
    category: 'Sports',
    date: new Date('2024-12-22'),
    time: '19:30',
    location: 'Crypto.com Arena',
    city: 'Los Angeles',
    state: 'CA',
    image:
      'https://images.unsplash.com/photo-1546519638-68711109c5f1?w=500&h=400&fit=crop',
    totalTickets: 20000,
    price: 200.0,
  },
  {
    title: 'Hamilton - Broadway Musical',
    description:
      'The groundbreaking musical that took Broadway by storm. Experience the revolutionary hip-hop infused telling of the story of Alexander Hamilton with world-class performers.',
    category: 'Theater',
    date: new Date('2024-12-18'),
    time: '20:00',
    location: 'Richard Rodgers Theatre',
    city: 'New York',
    state: 'NY',
    image:
      'https://images.unsplash.com/photo-1503203399967-96ba1ab1e5f1?w=500&h=400&fit=crop',
    totalTickets: 1500,
    price: 250.0,
  },
  {
    title: 'Taylor Swift - Eras Tour',
    description:
      'The biggest concert event of the year! Taylor Swift takes you on a journey through all her musical eras. Featuring special guests and incredible stage production.',
    category: 'Concert',
    date: new Date('2024-12-25'),
    time: '19:00',
    location: 'SoFi Stadium',
    city: 'Los Angeles',
    state: 'CA',
    image:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&h=400&fit=crop',
    totalTickets: 70000,
    price: 250.0,
  },
  {
    title: 'Oppenheimer - Limited Screening',
    description:
      'Christopher Nolan\'s epic biography of the father of the atomic bomb. A critically acclaimed film featuring stunning cinematography and a powerful narrative.',
    category: 'Movie',
    date: new Date('2024-12-19'),
    time: '19:00',
    location: 'Alamo Drafthouse Cinema',
    city: 'Austin',
    state: 'TX',
    image:
      'https://images.unsplash.com/photo-1545919678-dcd8edf19382?w=500&h=400&fit=crop',
    totalTickets: 150,
    price: 16.5,
  },
  {
    title: 'Digital Marketing Masterclass',
    description:
      'Learn the latest digital marketing strategies from industry experts. Cover SEO, social media marketing, content strategy, and paid advertising with hands-on examples.',
    category: 'Seminar',
    date: new Date('2024-12-28'),
    time: '10:00',
    location: 'Chicago Marriott Downtown',
    city: 'Chicago',
    state: 'IL',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop',
    totalTickets: 500,
    price: 199.0,
  },
  {
    title: 'UFC Championship Fight Night',
    description:
      'Witness intense hand-to-hand combat as elite UFC fighters battle for supremacy. An adrenaline-filled night of mixed martial arts action.',
    category: 'Sports',
    date: new Date('2024-12-29'),
    time: '20:00',
    location: 'T-Mobile Center',
    city: 'Kansas City',
    state: 'MO',
    image:
      'https://images.unsplash.com/photo-1550751528-faffbfoi9b3f?w=500&h=400&fit=crop',
    totalTickets: 10000,
    price: 350.0,
  },
  {
    title: 'The Lion King - Live Theater',
    description:
      'The award-winning musical adaptation of Disney\'s The Lion King. Experience stunning puppetry, incredible choreography, and unforgettable music.',
    category: 'Theater',
    date: new Date('2024-12-30'),
    time: '19:00',
    location: 'Minskoff Theatre',
    city: 'New York',
    state: 'NY',
    image:
      'https://images.unsplash.com/photo-1533613220915-609f21a91335?w=500&h=400&fit=crop',
    totalTickets: 1600,
    price: 200.0,
  },
];

const seedDatabase = async () => {
  try {
    // Connect to database and sync models
    console.log('Connecting to MySQL database...');
    await sequelize.authenticate();
    await sequelize.sync({ force: true }); // This will drop tables and recreate them
    console.log('✅ Database connected and synced');

    // Create organizer user
    console.log('Creating organizer user...');
    const organizer = await User.create(organizerData);
    console.log('✅ Organizer user created:', organizer.email);

    // Create events with organizer reference
    console.log('Adding dummy events...');
    const eventsWithOrganizer = eventsData.map((event) => ({
      ...event,
      organizerId: organizer.id,
      availableTickets: event.totalTickets,
    }));

    const createdEvents = await Event.bulkCreate(eventsWithOrganizer);
    console.log('✅ Successfully added', createdEvents.length, 'events');

    // Display created events
    console.log('\n📋 Sample Events Created:');
    createdEvents.forEach((event, index) => {
      console.log(`${index + 1}. ${event.title} - $${event.price}`);
    });

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n🔐 Organizer Login Credentials:');
    console.log('Email:', organizerData.email);
    console.log('Password:', organizerData.password);

    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
