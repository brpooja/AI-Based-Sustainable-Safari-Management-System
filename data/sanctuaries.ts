
import { Sanctuary, StateImpact } from '../types';

export const SANCTUARIES: Sanctuary[] = [
  {
    id: 'jim-corbett',
    name: 'Jim Corbett National Park',
    state: 'Uttarakhand',
    description: 'India\'s oldest and most prestigious National Park, famous for its Bengal tigers.',
    imageUrl: 'https://images.unsplash.com/photo-1590691566903-692bf5ca7493?auto=format&fit=crop&q=80&w=800',
    bestTimeToVisit: 'November to June',
    timings: '6:00 AM - 10:00 AM, 2:00 PM - 6:00 PM',
    entryFee: { indian: 200, foreigner: 1000 },
    officialWebsite: 'https://www.corbettonline.uk.gov.in/',
    coordinates: { lat: 29.5300, lng: 78.7747 },
    safariOptions: [
      { id: 'jc-1', name: 'Bijrani Jeep Safari', price: 4500, type: 'Jeep', capacity: 6, description: 'Morning/Evening safari in the buffer zone.' },
      { id: 'jc-2', name: 'Dhikala Canter Safari', price: 1500, type: 'Canter', capacity: 16, description: 'The best way to see the heart of the jungle.' },
      { id: 'jc-3', name: 'Jhirna Jeep Safari', price: 4200, type: 'Jeep', capacity: 6, description: 'Open throughout the year for bird watching.' }
    ],
    nearbyActivities: [
      { name: 'Garjiya Devi Temple', type: 'Temple', distance: '14 km', description: 'Sacred temple situated on a large rock in the Kosi River.' },
      { name: 'Corbett Falls', type: 'Waterfall', distance: '25 km', description: 'A scenic water fall surrounded by dense teak wood forest.' }
    ],
    accommodations: [
      { name: 'Corbett River Creek', type: 'Resort', isGreen: true, priceRange: '₹5000 - ₹8000', imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400' },
      { name: 'Dhikala Forest Lodge', type: 'Government Lodge', isGreen: true, priceRange: '₹2000 - ₹4000', imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=400' }
    ],
    restaurants: [
      { name: 'The Wild Crest', cuisine: 'North Indian', rating: 4.5 },
      { name: 'Jim\'s Kitchen', cuisine: 'Continental', rating: 4.2 }
    ]
  },
  {
    id: 'tadoba-andhari',
    name: 'Tadoba-Andhari Tiger Reserve',
    state: 'Maharashtra',
    description: 'The oldest and largest national park in Maharashtra, known for its high tiger density.',
    imageUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800',
    bestTimeToVisit: 'February to May',
    timings: '6:00 AM - 11:00 AM, 2:30 PM - 6:30 PM',
    entryFee: { indian: 100, foreigner: 1000 },
    officialWebsite: 'https://www.mytadoba.org/',
    coordinates: { lat: 20.2186, lng: 79.3512 },
    safariOptions: [
      { id: 'ta-1', name: 'Core Zone Jeep', price: 5500, type: 'Jeep', capacity: 6, description: 'Exclusive access to the core area.' },
      { id: 'ta-2', name: 'Buffer Zone Jeep', price: 4000, type: 'Jeep', capacity: 6, description: 'Explore the peripheral forest areas.' },
      { id: 'ta-3', name: 'Mini Bus Safari', price: 300, type: 'Canter', capacity: 22, description: 'Commonly available for budget travelers.' }
    ],
    nearbyActivities: [
      { name: 'Moharli Lake', type: 'Nature', distance: '2 km', description: 'A serene lake ideal for bird watching and evening strolls.' },
      { name: 'Irai Dam', type: 'Nature', distance: '15 km', description: 'A massive dam offering panoramic views of the forest.' }
    ],
    accommodations: [
      { name: 'Tadoba Jungle Camp', type: 'Eco-Lodge', isGreen: true, priceRange: '₹8000+', imageUrl: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=400' }
    ],
    restaurants: [
      { name: 'Saffron Restaurant', cuisine: 'Multi-cuisine', rating: 4.4 }
    ]
  },
  {
    id: 'sanjay-gandhi',
    name: 'Sanjay Gandhi National Park',
    state: 'Maharashtra',
    description: 'A unique protected area located within Mumbai city, housing the Kanheri Caves.',
    imageUrl: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&q=80&w=800',
    bestTimeToVisit: 'September to March',
    timings: '7:30 AM - 6:30 PM',
    entryFee: { indian: 70, foreigner: 250 },
    officialWebsite: 'https://sgnp.maharashtra.gov.in/',
    coordinates: { lat: 19.2288, lng: 72.9182 },
    safariOptions: [
      { id: 'sg-1', name: 'Lion & Tiger Safari (Bus)', price: 100, type: 'Canter', capacity: 20, description: 'Caged bus tour of predator enclosures.' },
      { id: 'sg-2', name: 'Nature Trail', price: 50, type: 'Jeep', capacity: 4, description: 'Walking trail with expert naturalists.' }
    ],
    nearbyActivities: [
      { name: 'Kanheri Caves', type: 'Caves', distance: 'Within Park', description: 'Ancient Buddhist rock-cut monuments spanning over 2000 years.' },
      { name: 'Vihar Lake', type: 'Nature', distance: '5 km', description: 'One of Mumbai\'s largest lakes located at the edge of the park.' }
    ],
    accommodations: [
      { name: 'Pine View Guest House', type: 'Government Guest House', isGreen: false, priceRange: '₹1500 - ₹3000', imageUrl: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=400' }
    ],
    restaurants: [
      { name: 'SGNP Canteen', cuisine: 'Indian Snacks', rating: 3.8 }
    ]
  },
  {
    id: 'kaziranga',
    name: 'Kaziranga National Park',
    state: 'Assam',
    description: 'Home to two-thirds of the world\'s great one-horned rhinoceroses.',
    imageUrl: 'https://images.unsplash.com/photo-1610484826967-09c57193783c?auto=format&fit=crop&q=80&w=800',
    bestTimeToVisit: 'November to April',
    timings: '7:30 AM - 4:00 PM',
    entryFee: { indian: 100, foreigner: 650 },
    officialWebsite: 'https://kaziranga.assam.gov.in/',
    coordinates: { lat: 26.5775, lng: 93.1711 },
    safariOptions: [
      { id: 'kz-1', name: 'Elephant Safari', price: 900, type: 'Elephant', capacity: 4, description: 'Early morning ride through high grass.' },
      { id: 'kz-2', name: 'Central Range Jeep Safari', price: 3500, type: 'Jeep', capacity: 6, description: 'Best for viewing rhinos and water buffalo.' },
      { id: 'kz-3', name: 'Brahmaputra Boat Safari', price: 1200, type: 'Boat', capacity: 8, description: 'See the river dolphins and water birds.' }
    ],
    nearbyActivities: [
      { name: 'Hathikuli Tea Estate', type: 'Agriculture', distance: '5 km', description: 'Beautiful tea gardens offering tours and fresh tea tasting.' },
      { name: 'Orchid Park', type: 'Garden', distance: '3 km', description: 'A biodiversity park housing hundreds of orchid species.' }
    ],
    accommodations: [
      { name: 'Iora - The Retreat', type: 'Luxury Resort', isGreen: true, priceRange: '₹7000 - ₹12000', imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=400' }
    ],
    restaurants: [
      { name: 'Assamese Thali Center', cuisine: 'Traditional Assamese', rating: 4.8 }
    ]
  },
  {
    id: 'ranthambore',
    name: 'Ranthambore National Park',
    state: 'Rajasthan',
    description: 'A former royal hunting ground and home to tigers, leopards and marsh crocodiles.',
    imageUrl: 'https://images.unsplash.com/photo-1621815185981-d1c93a936a5c?auto=format&fit=crop&q=80&w=800',
    bestTimeToVisit: 'October to June',
    timings: '6:30 AM - 10:00 AM, 2:30 PM - 6:30 PM',
    entryFee: { indian: 150, foreigner: 1200 },
    officialWebsite: 'https://fmdss.forest.rajasthan.gov.in/',
    coordinates: { lat: 25.8653, lng: 76.5113 },
    safariOptions: [
      { id: 'rb-1', name: 'Zone 1-5 Jeep Safari', price: 5200, type: 'Jeep', capacity: 6, description: 'Premium tiger spotting zones.' },
      { id: 'rb-2', name: 'Zone 6-10 Canter Safari', price: 1200, type: 'Canter', capacity: 20, description: 'Economical group safari.' }
    ],
    nearbyActivities: [
      { name: 'Ranthambore Fort', type: 'Historical', distance: 'Within Park', description: 'A majestic UNESCO World Heritage site overlooking the forest.' },
      { name: 'Jogi Mahal', type: 'Historical', distance: 'Within Park', description: 'An ancient guest house near the Padam Talao lake.' }
    ],
    accommodations: [
      { name: 'The Oberoi Vanyavilas', type: 'Luxury Tents', isGreen: true, priceRange: '₹45000+', imageUrl: 'https://images.unsplash.com/photo-1523413363574-c3c44b91965e?auto=format&fit=crop&q=80&w=400' }
    ],
    restaurants: [
      { name: 'Vivanta Sawai Madhopur', cuisine: 'Global', rating: 4.6 }
    ]
  }
];

export const IMPACT_DATA: StateImpact[] = [
  { state: 'Uttarakhand', forestCover: 24305, rangerFund: 450, wildlifeDensity: 8.5, carbonSequestration: 1200000 },
  { state: 'Assam', forestCover: 28312, rangerFund: 320, wildlifeDensity: 9.2, carbonSequestration: 980000 },
  { state: 'Rajasthan', forestCover: 16654, rangerFund: 210, wildlifeDensity: 6.8, carbonSequestration: 450000 },
  { state: 'Madhya Pradesh', forestCover: 77493, rangerFund: 890, wildlifeDensity: 8.9, carbonSequestration: 3500000 },
  { state: 'Kerala', forestCover: 21253, rangerFund: 280, wildlifeDensity: 7.4, carbonSequestration: 1100000 },
  { state: 'Gujarat', forestCover: 14857, rangerFund: 340, wildlifeDensity: 6.5, carbonSequestration: 600000 },
  { state: 'Maharashtra', forestCover: 50798, rangerFund: 610, wildlifeDensity: 7.2, carbonSequestration: 2100000 }
];
