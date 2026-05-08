import { Property, Locality, Review } from '../types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    name: 'Serene Stays Luxury PG',
    type: 'PG',
    locality: 'Koramangala, 4th Block',
    landmark: 'Near Sony World Signal',
    rent: 15000,
    deposit: 30000,
    trustScore: 98,
    safetyScore: 95,
    commuteTime: '12 mins',
    distance: 1.2,
    lat: 12.9339,
    lng: 77.6300,
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800'
    ],
    amenities: ['High-speed WiFi', '3 Meals included', 'Regular Housekeeping', 'AC Rooms', 'Power Backup'],
    verified: true,
    foodIncluded: true,
    sharing: 'Double',
    rules: ['No loud music after 10 PM', 'Visitors till 8 PM only', 'No smoking indoors'],
    description: 'A premium PG offering professional management and high-quality food in the heart of the tech hub.',
    ownerId: 'owner1'
  },
  {
    id: '2',
    name: 'Indiranagar Urban Studio',
    type: 'Room',
    locality: 'Indiranagar, 12th Main',
    landmark: 'Behind Toit Brewery',
    rent: 22000,
    deposit: 45000,
    trustScore: 94,
    safetyScore: 98,
    commuteTime: '8 mins',
    distance: 0.8,
    lat: 12.9678,
    lng: 77.6420,
    images: [
      'https://images.unsplash.com/photo-1536376074432-ca02fa30339e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800'
    ],
    amenities: ['Private Balcony', 'Fully Functional Kitchen', 'Washing Machine', 'Smart TV', 'Desk Space'],
    verified: true,
    foodIncluded: false,
    sharing: 'Private',
    rules: ['Maintenance fee separate', 'Pets allowed with notification'],
    description: 'Beautifully designed studio room for working professionals seeking privacy and style.',
    ownerId: 'owner2'
  },
  {
    id: '3',
    name: 'The Zostel Community',
    type: 'Hostel',
    locality: 'HSR Layout, Sector 2',
    landmark: 'Opposite BDA Complex',
    rent: 8500,
    deposit: 15000,
    trustScore: 89,
    safetyScore: 92,
    commuteTime: '20 mins',
    distance: 3.5,
    lat: 12.9141,
    lng: 77.6411,
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1520277739336-7bf67edfa768?auto=format&fit=crop&q=80&w=800'
    ],
    amenities: ['Common Room', 'Gaming Zone', 'Shared Kitchen', 'Laundry Area', 'Self Check-in'],
    verified: true,
    foodIncluded: false,
    sharing: 'Triple',
    rules: ['Active social participation encouraged', 'Clean up after use'],
    description: 'The liveliest hostel in HSR. Perfect for early-stage startup founders and students.',
    ownerId: 'owner3'
  },
  {
    id: '4',
    name: 'Heritage Homestay Garden',
    type: 'Homestay',
    locality: 'Jayanagar, 5th Block',
    landmark: 'Near Jayanagar Metro',
    rent: 18000,
    deposit: 35000,
    trustScore: 99,
    safetyScore: 99,
    commuteTime: '15 mins',
    distance: 2.2,
    lat: 12.9182,
    lng: 77.5843,
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1449156001402-286884399e5a?auto=format&fit=crop&q=80&w=800'
    ],
    amenities: ['Home-cooked Food', 'Garden Access', 'Library', 'Yoga Space', 'Friendly Environment'],
    verified: true,
    foodIncluded: true,
    sharing: 'Single',
    rules: ['Respect family hours', 'Vegetarian food only'],
    description: 'Experience a warm, family atmosphere in a traditional Jayanagar bungalow.',
    ownerId: 'owner4'
  },
  {
    id: '5',
    name: 'Whitefield Tech Haven',
    type: 'PG',
    locality: 'Whitefield, ITPL Main Rd',
    landmark: 'Near Hope Farm',
    rent: 14000,
    deposit: 25000,
    trustScore: 91,
    safetyScore: 88,
    commuteTime: '25 mins',
    distance: 12.5,
    lat: 12.9698,
    lng: 77.7499,
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
    ],
    amenities: ['Gym', 'Cafeteria', 'Biometric Entry', 'Shuttle Service'],
    verified: true,
    foodIncluded: true,
    sharing: 'Double',
    rules: ['ID proof mandatory', 'No visitors in room'],
    description: 'Modern PG tailored for IT professionals working in the Whitefield cluster.',
    ownerId: 'owner5'
  },
  {
    id: '6',
    name: 'Bellandur Eco Park Room',
    type: 'Room',
    locality: 'Bellandur, Outer Ring Rd',
    landmark: 'Opposite EcoSpace',
    rent: 28000,
    deposit: 50000,
    trustScore: 97,
    safetyScore: 90,
    commuteTime: '5 mins',
    distance: 0.5,
    lat: 12.9279,
    lng: 77.6833,
    images: [
      'https://images.unsplash.com/photo-1512918766675-ed20130bb746?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1560448194-44cf92ca6033?auto=format&fit=crop&q=80&w=800'
    ],
    amenities: ['Walk-to-work', 'High-end furniture', 'Cleaning robot', 'Coffee machine'],
    verified: true,
    foodIncluded: false,
    sharing: 'Private',
    rules: ['Quiet hours post 11 PM', 'Electricity as per meter'],
    description: 'Ultra-convenient room right across major tech parks. Save hours on commute every day.',
    ownerId: 'owner6'
  }
];

export const LOCALITIES: Locality[] = [
  {
    id: 'l1',
    name: 'Koramangala',
    image: 'https://images.unsplash.com/photo-1596422846543-b5413346901a?auto=format&fit=crop&q=80&w=800',
    avgRent: 15000,
    trustScore: 95,
    safetyScore: 90,
    commuteEstimate: '10-20 mins',
    transport: ['BMTC Bus', 'Auto Rikshaw', 'Metro nearby'],
    foodPlaces: ['Social', 'Ente Keralam', 'Truffles'],
    summary: 'The startup capital of India. Vibrant, youthful, and filled with amenities.'
  },
  {
    id: 'l2',
    name: 'HSR Layout',
    image: 'https://images.unsplash.com/photo-1590644365607-1c5a519a9917?auto=format&fit=crop&q=80&w=800',
    avgRent: 12000,
    trustScore: 92,
    safetyScore: 94,
    commuteEstimate: '15-25 mins',
    transport: ['Bus', 'Cycle paths'],
    foodPlaces: ['Onesta', 'Kapoor\'s Kitchen'],
    summary: 'Spacious roads, great parks, and extremely well-organized layout.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: 'u1',
    userName: 'Ananya Sharma',
    userImage: 'https://i.pravatar.cc/150?u=a1',
    rating: 5,
    cleanliness: 5,
    safety: 5,
    ownerBehavior: 4,
    comment: 'Been staying here for 6 months. The food is actually like home and the locality is extremely safe for women.',
    date: '2024-03-15',
    verified: true
  },
  {
    id: 'r2',
    userId: 'u2',
    userName: 'Rohan Mehta',
    userImage: 'https://i.pravatar.cc/150?u=a2',
    rating: 4,
    cleanliness: 4,
    safety: 5,
    ownerBehavior: 5,
    comment: 'Great connectivity and the trust verification really helped me move in quickly without worries.',
    date: '2024-04-02',
    verified: true
  }
];
