// Comprehensive mock data for frontend mockup
// No backend required - perfect for demos and screenshots

export interface Listing {
  id: number;
  image_url: string;
  title: string;
  location: string;
  price_per_month: number;
  rating: number;
  reviews: number;
  capacity: number;
  type: 'Living' | 'Office' | 'Studio' | 'Storage' | 'Fitness' | 'Workshop' | 'Event Space';
  description?: string;
  size?: number;
  amenities?: string[];
  owner_id: number;
}

export interface User {
  id: number;
  google_id?: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  created_at?: string;
  bio?: string;
  joined: string;
  verified: boolean;
  totalReviews?: number;
  averageRating?: number;
  responseRate?: number;
  responseTime?: string;
}

export interface Conversation {
  id: number;
  other_user_id: number;
  other_user_name: string;
  other_user_email: string;
  last_message: string;
  last_message_time: string;
  unread_count: number;
}

export interface Message {
  id: number;
  conversation_id: number;
  sender_id: number;
  sender_name: string;
  content: string;
  created_at: string;
  read_at: string | null;
}

export interface Review {
  id: number;
  userId: number;
  reviewerName: string;
  rating: number;
  date: string;
  comment: string;
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: 1,
    email: 'anna.schmidt@example.com',
    full_name: 'Anna Schmidt',
    avatar_url: '',
    joined: '2022',
    verified: true,
    bio: 'Berlin local with a passion for sharing spaces and building community. I believe in sustainable living and helping others find affordable solutions in our beautiful city.',
    totalReviews: 42,
    averageRating: 4.8,
    responseRate: 95,
    responseTime: 'within an hour',
  },
  {
    id: 2,
    email: 'michael.weber@example.com',
    full_name: 'Michael Weber',
    avatar_url: '',
    joined: '2021',
    verified: true,
    bio: 'Property owner in Mitte with several basement spaces available for creative and business use. Always happy to work with reliable tenants.',
    totalReviews: 67,
    averageRating: 4.9,
    responseRate: 98,
    responseTime: 'within a few hours',
  },
  {
    id: 3,
    email: 'sarah.mueller@example.com',
    full_name: 'Sarah Müller',
    avatar_url: '',
    joined: '2023',
    verified: true,
    bio: 'Yoga instructor and wellness enthusiast. I rent out my peaceful basement studio for fitness and meditation sessions.',
    totalReviews: 28,
    averageRating: 4.9,
    responseRate: 100,
    responseTime: 'within a few hours',
  },
  {
    id: 4,
    email: 'thomas.klein@example.com',
    full_name: 'Thomas Klein',
    avatar_url: '',
    joined: '2020',
    verified: true,
    bio: 'Art collector and gallery owner. My basement spaces are perfect for artists, workshops, and creative projects.',
    totalReviews: 89,
    averageRating: 4.7,
    responseRate: 92,
    responseTime: 'within a day',
  },
  {
    id: 5,
    email: 'julia.becker@example.com',
    full_name: 'Julia Becker',
    avatar_url: '',
    joined: '2022',
    verified: true,
    bio: 'Small business owner offering affordable workspace solutions for startups and freelancers in Berlin.',
    totalReviews: 56,
    averageRating: 4.6,
    responseRate: 88,
    responseTime: 'within a few hours',
  },
];

// Mock Listings (20+ diverse listings)
export const mockListings: Listing[] = [
  {
    id: 1,
    image_url: '/src/assets/listing-1.jpg',
    title: 'Industrial Loft Bedroom',
    location: 'Kreuzberg, Berlin',
    price_per_month: 850,
    rating: 4.9,
    reviews: 127,
    capacity: 2,
    type: 'Living',
    description: 'A beautifully renovated basement bedroom in the heart of Kreuzberg. Perfect for a single person or couple. Features include modern furnishings, natural light, heating, and access to shared kitchen and bathroom.',
    size: 28,
    amenities: ['WiFi', 'Electricity', 'Security', 'Climate Control'],
    owner_id: 1,
  },
  {
    id: 2,
    image_url: '/src/assets/listing-2.jpg',
    title: 'Creative Workspace Studio',
    location: 'Friedrichshain, Berlin',
    price_per_month: 680,
    rating: 4.8,
    reviews: 94,
    capacity: 4,
    type: 'Office',
    description: 'Modern basement workspace ideal for creative projects or small business operations. High ceilings, natural light from windows, and excellent soundproofing. Perfect for team collaborations.',
    size: 45,
    amenities: ['WiFi', 'Electricity', 'Security', 'Climate Control', 'Parking'],
    owner_id: 2,
  },
  {
    id: 3,
    image_url: '/src/assets/listing-3.jpg',
    title: 'Music Production Studio',
    location: 'Neukölln, Berlin',
    price_per_month: 920,
    rating: 5.0,
    reviews: 156,
    capacity: 6,
    type: 'Studio',
    description: 'Professional-grade music production studio with soundproofing, acoustic treatment, and all the amenities musicians need. Equipment rental available.',
    size: 52,
    amenities: ['WiFi', 'Electricity', 'Security', 'Climate Control', 'Soundproofing'],
    owner_id: 3,
  },
  {
    id: 4,
    image_url: '/src/assets/listing-4.jpg',
    title: 'Secure Storage Unit',
    location: 'Charlottenburg, Berlin',
    price_per_month: 280,
    rating: 4.6,
    reviews: 73,
    capacity: 1,
    type: 'Storage',
    description: 'Clean, dry, and secure storage space. Perfect for seasonal items, furniture, or business inventory. 24/7 access with keycard entry.',
    size: 20,
    amenities: ['Security', 'Climate Control', '24/7 Access'],
    owner_id: 4,
  },
  {
    id: 5,
    image_url: '/src/assets/listing-1.jpg',
    title: 'Yoga & Meditation Space',
    location: 'Prenzlauer Berg, Berlin',
    price_per_month: 550,
    rating: 4.9,
    reviews: 112,
    capacity: 8,
    type: 'Fitness',
    description: 'Peaceful basement studio perfect for yoga, meditation, or small fitness classes. Natural materials, excellent ventilation, and serene atmosphere.',
    size: 40,
    amenities: ['WiFi', 'Climate Control', 'Shower', 'Changing Room'],
    owner_id: 3,
  },
  {
    id: 6,
    image_url: '/src/assets/listing-2.jpg',
    title: 'Photography Studio',
    location: 'Mitte, Berlin',
    price_per_month: 790,
    rating: 4.7,
    reviews: 88,
    capacity: 5,
    type: 'Studio',
    description: 'Versatile photography studio with white cyclorama wall, professional lighting setup available, and plenty of space for equipment.',
    size: 48,
    amenities: ['WiFi', 'Electricity', 'High Ceilings', 'Parking'],
    owner_id: 2,
  },
  {
    id: 7,
    image_url: '/src/assets/listing-3.jpg',
    title: 'Woodworking Workshop',
    location: 'Tempelhof, Berlin',
    price_per_month: 650,
    rating: 4.5,
    reviews: 45,
    capacity: 3,
    type: 'Workshop',
    description: 'Well-equipped workshop space for woodworking and crafts. Includes workbenches, good ventilation, and power outlets. Bring your own tools.',
    size: 55,
    amenities: ['Electricity', 'Ventilation', 'Storage', 'Parking'],
    owner_id: 4,
  },
  {
    id: 8,
    image_url: '/src/assets/listing-4.jpg',
    title: 'Art Gallery Space',
    location: 'Kreuzberg, Berlin',
    price_per_month: 1100,
    rating: 4.8,
    reviews: 67,
    capacity: 30,
    type: 'Event Space',
    description: 'Spacious basement gallery perfect for exhibitions, pop-up shows, and cultural events. White walls, track lighting, and great foot traffic.',
    size: 85,
    amenities: ['WiFi', 'Electricity', 'Bathroom', 'Kitchen Access'],
    owner_id: 4,
  },
  {
    id: 9,
    image_url: '/src/assets/listing-1.jpg',
    title: 'Cozy Home Office',
    location: 'Schöneberg, Berlin',
    price_per_month: 420,
    rating: 4.7,
    reviews: 56,
    capacity: 1,
    type: 'Office',
    description: 'Quiet private office space perfect for remote work. Desk, chair, and excellent WiFi included. Separate entrance for privacy.',
    size: 18,
    amenities: ['WiFi', 'Desk', 'Chair', 'Climate Control'],
    owner_id: 5,
  },
  {
    id: 10,
    image_url: '/src/assets/listing-2.jpg',
    title: 'Band Rehearsal Room',
    location: 'Neukölln, Berlin',
    price_per_month: 580,
    rating: 4.6,
    reviews: 92,
    capacity: 6,
    type: 'Studio',
    description: 'Soundproof rehearsal space perfect for bands. Drum kit, amps, and PA system available. Hourly or monthly rental options.',
    size: 35,
    amenities: ['Soundproofing', 'Electricity', 'Equipment Storage'],
    owner_id: 3,
  },
  {
    id: 11,
    image_url: '/src/assets/listing-3.jpg',
    title: 'Wine Cellar Storage',
    location: 'Wilmersdorf, Berlin',
    price_per_month: 380,
    rating: 4.9,
    reviews: 34,
    capacity: 1,
    type: 'Storage',
    description: 'Temperature and humidity-controlled storage perfect for wine collections. Secure, clean, and professionally maintained.',
    size: 15,
    amenities: ['Climate Control', 'Security', 'Temperature Control'],
    owner_id: 1,
  },
  {
    id: 12,
    image_url: '/src/assets/listing-4.jpg',
    title: 'Startup Coworking Space',
    location: 'Friedrichshain, Berlin',
    price_per_month: 720,
    rating: 4.8,
    reviews: 78,
    capacity: 8,
    type: 'Office',
    description: 'Shared workspace perfect for startups and small teams. Meeting room access, kitchen, and vibrant community of entrepreneurs.',
    size: 60,
    amenities: ['WiFi', 'Kitchen', 'Meeting Rooms', 'Printer', 'Coffee'],
    owner_id: 5,
  },
  {
    id: 13,
    image_url: '/src/assets/listing-1.jpg',
    title: 'Dance Studio',
    location: 'Mitte, Berlin',
    price_per_month: 890,
    rating: 4.9,
    reviews: 104,
    capacity: 12,
    type: 'Fitness',
    description: 'Professional dance studio with mirrors, ballet barres, and sprung floor. Perfect for classes, rehearsals, and performances.',
    size: 70,
    amenities: ['Mirrors', 'Sound System', 'Changing Rooms', 'Shower'],
    owner_id: 3,
  },
  {
    id: 14,
    image_url: '/src/assets/listing-2.jpg',
    title: 'Bicycle Storage Room',
    location: 'Prenzlauer Berg, Berlin',
    price_per_month: 180,
    rating: 4.5,
    reviews: 28,
    capacity: 1,
    type: 'Storage',
    description: 'Secure bike storage with individual lockers. Perfect for expensive bikes or multiple bike storage. Easy access and well-lit.',
    size: 12,
    amenities: ['Security', '24/7 Access', 'Bike Racks'],
    owner_id: 1,
  },
  {
    id: 15,
    image_url: '/src/assets/listing-3.jpg',
    title: 'Podcast Recording Studio',
    location: 'Kreuzberg, Berlin',
    price_per_month: 620,
    rating: 5.0,
    reviews: 89,
    capacity: 4,
    type: 'Studio',
    description: 'Professional podcast studio with acoustic treatment, microphones, mixing desk, and recording software. Perfect for content creators.',
    size: 25,
    amenities: ['Soundproofing', 'Recording Equipment', 'WiFi', 'Editing Software'],
    owner_id: 2,
  },
  {
    id: 16,
    image_url: '/src/assets/listing-4.jpg',
    title: 'Private Gym Space',
    location: 'Charlottenburg, Berlin',
    price_per_month: 750,
    rating: 4.7,
    reviews: 61,
    capacity: 3,
    type: 'Fitness',
    description: 'Fully equipped private gym with weights, cardio equipment, and functional training area. Perfect for personal training or small groups.',
    size: 50,
    amenities: ['Equipment', 'Shower', 'Climate Control', 'Mirrors'],
    owner_id: 5,
  },
  {
    id: 17,
    image_url: '/src/assets/listing-1.jpg',
    title: 'Theater Rehearsal Space',
    location: 'Neukölln, Berlin',
    price_per_month: 680,
    rating: 4.8,
    reviews: 52,
    capacity: 15,
    type: 'Event Space',
    description: 'Spacious rehearsal space for theater groups. Open floor plan, good acoustics, and flexible layout. Props storage available.',
    size: 75,
    amenities: ['Sound System', 'Lighting', 'Storage', 'Bathroom'],
    owner_id: 4,
  },
  {
    id: 18,
    image_url: '/src/assets/listing-2.jpg',
    title: 'Vintage Furniture Storage',
    location: 'Friedrichshain, Berlin',
    price_per_month: 320,
    rating: 4.6,
    reviews: 39,
    capacity: 1,
    type: 'Storage',
    description: 'Climate-controlled storage perfect for antiques and vintage furniture. Clean, dry, and pest-free environment with regular maintenance.',
    size: 30,
    amenities: ['Climate Control', 'Security', 'Easy Access'],
    owner_id: 1,
  },
  {
    id: 19,
    image_url: '/src/assets/listing-3.jpg',
    title: 'Ceramic & Pottery Studio',
    location: 'Prenzlauer Berg, Berlin',
    price_per_month: 580,
    rating: 4.9,
    reviews: 71,
    capacity: 6,
    type: 'Workshop',
    description: 'Pottery studio with wheels, kiln access, and glazing area. Perfect for ceramic artists. Workshop classes also available.',
    size: 42,
    amenities: ['Kiln', 'Water Access', 'Storage', 'Ventilation'],
    owner_id: 3,
  },
  {
    id: 20,
    image_url: '/src/assets/listing-4.jpg',
    title: 'Event Venue & Party Space',
    location: 'Mitte, Berlin',
    price_per_month: 1200,
    rating: 4.8,
    reviews: 95,
    capacity: 50,
    type: 'Event Space',
    description: 'Large basement venue perfect for parties, corporate events, and celebrations. Bar area, sound system, and catering-friendly kitchen.',
    size: 120,
    amenities: ['Bar', 'Sound System', 'Kitchen', 'Bathroom', 'Coat Check'],
    owner_id: 2,
  },
];

// Mock Reviews
export const mockReviews: Review[] = [
  {
    id: 1,
    userId: 1,
    reviewerName: 'Thomas M.',
    rating: 5,
    date: 'March 2024',
    comment: 'Anna was incredibly helpful and responsive. The space was exactly as described and perfect for my needs. Highly recommend!',
  },
  {
    id: 2,
    userId: 1,
    reviewerName: 'Sarah K.',
    rating: 4.5,
    date: 'February 2024',
    comment: 'Great experience overall. Anna made the process very smooth and was always available to answer questions.',
  },
  {
    id: 3,
    userId: 1,
    reviewerName: 'David L.',
    rating: 5,
    date: 'January 2024',
    comment: 'Professional and trustworthy host. The basement space exceeded my expectations. Will definitely work with Anna again.',
  },
  {
    id: 4,
    userId: 2,
    reviewerName: 'Lisa R.',
    rating: 5,
    date: 'March 2024',
    comment: 'Michael is an excellent host! Very professional and the workspace is fantastic. Great communication throughout.',
  },
  {
    id: 5,
    userId: 2,
    reviewerName: 'Jonas P.',
    rating: 4.8,
    date: 'February 2024',
    comment: 'Wonderful experience renting from Michael. The space is well-maintained and exactly what we needed for our startup.',
  },
  {
    id: 6,
    userId: 3,
    reviewerName: 'Emma W.',
    rating: 5,
    date: 'March 2024',
    comment: 'Sarah\'s yoga studio is a peaceful oasis. Perfect for meditation and classes. Highly recommended!',
  },
  {
    id: 7,
    userId: 4,
    reviewerName: 'Max B.',
    rating: 4.7,
    date: 'February 2024',
    comment: 'Thomas provided excellent gallery space for our art exhibition. Professional and accommodating.',
  },
];

// Mock Conversations
export const mockConversations: Conversation[] = [
  {
    id: 1,
    other_user_id: 2,
    other_user_name: 'Michael Weber',
    other_user_email: 'michael.weber@example.com',
    last_message: 'The space is available from next Monday. Would you like to schedule a viewing?',
    last_message_time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    unread_count: 1,
  },
  {
    id: 2,
    other_user_id: 3,
    other_user_name: 'Sarah Müller',
    other_user_email: 'sarah.mueller@example.com',
    last_message: 'Thanks for your interest! The yoga studio is perfect for your needs.',
    last_message_time: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    unread_count: 0,
  },
  {
    id: 3,
    other_user_id: 1,
    other_user_name: 'Anna Schmidt',
    other_user_email: 'anna.schmidt@example.com',
    last_message: 'I can offer a 10% discount for long-term rentals (6+ months).',
    last_message_time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    unread_count: 0,
  },
];

// Mock Messages
export const mockMessages: { [conversationId: number]: Message[] } = {
  1: [
    {
      id: 1,
      conversation_id: 1,
      sender_id: 100, // Current user
      sender_name: 'You',
      content: 'Hi Michael, I\'m interested in your creative workspace. Is it still available?',
      created_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      read_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 2,
      conversation_id: 1,
      sender_id: 2,
      sender_name: 'Michael Weber',
      content: 'Hello! Yes, the workspace is available. What kind of work are you planning to do there?',
      created_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      read_at: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 3,
      conversation_id: 1,
      sender_id: 100,
      sender_name: 'You',
      content: 'We\'re a small tech startup, 4 people. We need a quiet space for development work.',
      created_at: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
      read_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 4,
      conversation_id: 1,
      sender_id: 2,
      sender_name: 'Michael Weber',
      content: 'The space is available from next Monday. Would you like to schedule a viewing?',
      created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      read_at: null,
    },
  ],
  2: [
    {
      id: 5,
      conversation_id: 2,
      sender_id: 100,
      sender_name: 'You',
      content: 'Hi Sarah, I teach yoga and I\'m looking for a space to hold classes. Can you tell me more about your studio?',
      created_at: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(),
      read_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 6,
      conversation_id: 2,
      sender_id: 3,
      sender_name: 'Sarah Müller',
      content: 'Thanks for your interest! The yoga studio is perfect for your needs.',
      created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      read_at: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(),
    },
  ],
  3: [
    {
      id: 7,
      conversation_id: 3,
      sender_id: 100,
      sender_name: 'You',
      content: 'Hello Anna, I\'m interested in long-term storage. What are your rates?',
      created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      read_at: new Date(Date.now() - 3.5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 8,
      conversation_id: 3,
      sender_id: 1,
      sender_name: 'Anna Schmidt',
      content: 'I can offer a 10% discount for long-term rentals (6+ months).',
      created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      read_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
};

// Current logged-in user (for demo)
export const currentUser: User = {
  id: 100,
  email: 'demo.user@example.com',
  full_name: 'Demo User',
  avatar_url: '',
  joined: '2024',
  verified: true,
  bio: 'Exploring basement spaces in Berlin for my creative projects.',
};
