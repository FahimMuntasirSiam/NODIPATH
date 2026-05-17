require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const Destination = require('../models/Destination');
const Tour = require('../models/Tour');
const BlogPost = require('../models/BlogPost');
const GalleryImage = require('../models/GalleryImage');
const Admin = require('../models/Admin');

const destinationsData = [
  {
    slug: 'sundarbans',
    name: 'The Sundarbans',
    region: 'Khulna Division',
    description: 'The world\'s largest mangrove forest and home of the majestic Royal Bengal Tiger.',
    longDescription: 'Spanning across Bangladesh and India, the Sundarbans is a UNESCO World Heritage site and a breathtaking labyrinth of tidal waterways, mudflats, and small islands. Floating on a luxury cruise ship through these misty channels reveals a pristine, primeval world. Visitors can trek through the dense forest, spot spotted deer, wild boars, crocodiles, and if truly fortunate, catch a glimpse of the elusive Royal Bengal Tiger.',
    coverImage: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1608958416769-cf77d33fc9b1?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1627894483216-2138af692e2e?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Royal Bengal Tiger Spotting', 'Silent Wooden Boat Canal Cruising', 'Wildlife Watchtower Treks', 'Kotka Beach Wilderness Walk'],
    quickFacts: {
      area: '10,000 sq km',
      distanceFromDhaka: '280 km (Transit via Jessore/Khulna)',
      bestTime: 'Winter (November to February)'
    },
    mapCoordinates: { lat: 21.9497, lng: 89.1833 }
  },
  {
    slug: 'coxs-bazar',
    name: 'Cox\'s Bazar',
    region: 'Chittagong Division',
    description: 'The world\'s longest unbroken natural sandy sea beach, stretching 120 kilometers.',
    longDescription: 'Famed for its dramatic sunset views over the Bay of Bengal, Cox\'s Bazar is the crown jewel of Bangladeshi tourism. Stretching over 120km of soft, golden sand, it is bordered by towering green hills on one side and warm, blue waters on the other. Beyond the main beach, nodes like Inani Beach and Himchari offer quiet rock-strewn shores, waterfalls, and high-altitude viewpoints. It is an amazing coastal paradise for surfing, seafood dining, and premium marine drives.',
    coverImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1621245842827-0248f074d28d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616860010915-f5be89304b49?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['120km Unbroken Sandy Beach', 'Marine Drive Scenic Highway', 'Traditional Moon Boat Fishing Port', 'Inani Coral Reef Walk'],
    quickFacts: {
      area: '120 km shoreline',
      distanceFromDhaka: '390 km (Direct Flights 45 mins)',
      bestTime: 'October to March'
    },
    mapCoordinates: { lat: 21.4272, lng: 92.0058 }
  },
  {
    slug: 'sylhet',
    name: 'Sylhet & Sreemangal',
    region: 'Sylhet Division',
    description: 'Emerald green tea estates, wetlands, and torrential rain-fed waterfalls.',
    longDescription: 'Sylhet, nestled in the northeastern corner of the country, is a region of rolling hills blanketed in lush green tea gardens. Sreemangal, the tea capital, offers silent walks through misty estates where workers pluck tea leaves under a canopy of shade trees. Sylhet is also home to Ratargul Swamp Forest (the only freshwater swamp forest in Bangladesh), Jaflong\'s dramatic crystal riverbed, and the deep marshes of Tanguar Haor, which host millions of migratory birds.',
    coverImage: 'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1596422846543-75c6fc18a523?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1626014903708-4127027668b1?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Rolling Green Tea Gardens', 'Ratargul Freshwater Swamp Kayaking', 'Lalakhal Turquoise River Boat Ride', 'Sreemangal 7-Layer Tea Tasting'],
    quickFacts: {
      area: '12,500 sq km',
      distanceFromDhaka: '240 km (Trains/Flights available)',
      bestTime: 'Monsoon (Rain beauty) & Winter'
    },
    mapCoordinates: { lat: 24.8949, lng: 91.8687 }
  },
  {
    slug: 'rangamati',
    name: 'Rangamati Hill Tracts',
    region: 'Chittagong Division',
    description: 'Serene blue lakes, bamboo forest highlands, and rich tribal heritage.',
    longDescription: 'Set amidst the lush green hills of the Chittagong Hill Tracts, Rangamati is located on the shores of Kaptai Lake—the largest artificial lake in Asia. With its peaceful islands, traditional handloom weaving centers, and floating markets, Rangamati feels like a separate, pristine world. The indigenous Chakma, Marma, and Tripura cultures add a beautiful depth to the landscape. Visitors can kayak on Kaptai Lake, hike to spectacular waterfalls, and stay in rustic lakefront eco-cottages.',
    coverImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Kaptai Lake Boat Cruises', 'Hanging Bridge Panoramic Views', 'Chakma Weaving Villages', 'Shuvolong Waterfall Hikes'],
    quickFacts: {
      area: '6,100 sq km',
      distanceFromDhaka: '340 km (Transit via Chittagong)',
      bestTime: 'October to February'
    },
    mapCoordinates: { lat: 22.6574, lng: 92.1798 }
  },
  {
    slug: 'barisal',
    name: 'Barisal River Delta',
    region: 'Barisal Division',
    description: 'The Venice of the East, famed for floating guava markets and sprawling river networks.',
    longDescription: 'Barisal lies in the heart of the great river delta. Life here is entirely governed by water. Sprawling river networks, lush paddy fields, and historical houses form the background. The primary attraction is the floating guava markets, where hundreds of traditional wooden boats congregate in narrow canals, loaded with freshly harvested guavas. Exploring the peaceful backwaters by small wooden paddle boats gives an intimate look at authentic, slow-paced rural Bangladeshi life.',
    coverImage: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1542856391-010fb87dcfed?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596207891316-23851be3cc20?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Floating Guava Market Cruises', 'Traditional Canal Paddling', 'Nipa Palm Delta Forest walks', 'Sprawling Waterway Labyrinths'],
    quickFacts: {
      area: '7,300 sq km',
      distanceFromDhaka: '180 km (Premium Overnight Rocket Steamer)',
      bestTime: 'Monsoon (July to September for Guavas)'
    },
    mapCoordinates: { lat: 22.7010, lng: 90.3535 }
  },
  {
    slug: 'dhaka',
    name: 'Dhaka Heritage',
    region: 'Dhaka Division',
    description: 'The bustling capital of 20 million people, rich Mughal architecture, and rickshaw art.',
    longDescription: 'Dhaka is a historic metropolis of overwhelming energy and deep heritage. Straddling the Buriganga River, Old Dhaka contains a dense maze of lanes lined with ancient spice markets, historic mosques, Armenian churches, and the majestic Lalbagh Fort—a 17th-century Mughal palace complex. Traveling through the city on a beautifully hand-painted rickshaw, capturing the fragrance of biryani, and watching the sunset over the busy river port at Sadarghat is an unforgettable sensory experience.',
    coverImage: 'https://images.unsplash.com/photo-1567201864-473617b07e4d?q=80&w=1200&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1609137144813-90d565610e75?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['17th-century Mughal Lalbagh Fort', 'Sadarghat River Terminal Chaos', 'Ahsan Manzil Pink Palace Tours', 'Traditional Rickshaw Ride & Street Food'],
    quickFacts: {
      area: '300 sq km',
      distanceFromDhaka: '0 km (Central Hub)',
      bestTime: 'October to March'
    },
    mapCoordinates: { lat: 23.8103, lng: 90.4125 }
  }
];

const toursData = [
  {
    slug: 'sundarbans-tiger-safari',
    name: 'Misty Mangrove Tiger Safari',
    destination: 'The Sundarbans',
    category: 'wildlife',
    duration: 4,
    groupSizeMin: 4,
    groupSizeMax: 12,
    difficulty: 'moderate',
    priceFrom: 28500,
    coverImage: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1608958416769-cf77d33fc9b1?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1627894483216-2138af692e2e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['3 nights aboard the premium MV Banalata', 'Deep jungle walking expedition with armed forest guards', 'Silent wooden boat rowing in narrow creek networks', 'Spotting Spotted Deer, Kingfishers, and Crocodiles'],
    itinerary: [
      {
        day: 1,
        title: 'Boarding the Cruise at Khulna',
        description: 'Board the luxury motor vessel MV Banalata in the early morning at Khulna Shipyard Ghat. Enjoy a welcome coconut drink as we weigh anchor and set sail south towards the Bay of Bengal. Spot river dolphins jumping in the Rupsha river. Dinner on the deck as the forest shadows close in around us.',
        meals: 'Lunch, Dinner',
        accommodation: 'MV Banalata Private Air-Conditioned Cabin'
      },
      {
        day: 2,
        title: 'Deep Forest Trekking & Kotka Watchtower',
        description: 'Wake up early for a silent wooden boat rowing tour through the narrow misty canals, catching active birds and deer. After breakfast, go ashore at Kotka Office Sanctuary. Embark on a 6km forest hike through open grasslands and muddy tiger paths to a beautiful watchtower. Relax at the wild beach of Kotka.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'MV Banalata Private Air-Conditioned Cabin'
      },
      {
        day: 3,
        title: 'Harbaria Tiger Trail & Wildlife Tracking',
        description: 'Sail to Harbaria Eco-Tourism Sanctuary. Go on a forest walk along wooden elevated walkways and search for fresh tiger footprints on the soft black clay. Listen to monkey alarm calls indicating tigers nearby. Afternoon mud bath and crabbing tour on a remote sandy shore.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'MV Banalata Private Air-Conditioned Cabin'
      },
      {
        day: 4,
        title: 'Karamjal Dolphin Station & Khulna Return',
        description: 'Visit Karamjal Crocodile Breeding Station in the morning. Learn about mangrove conservation initiatives from local guides. Begin sailing north, arriving back in Khulna by 6:00 PM for private airport transfers to Jessore.',
        meals: 'Breakfast, Lunch',
        accommodation: 'None'
      }
    ],
    included: ['All luxury shipboard cabin accommodation', 'All meals (Traditional Bengali & Continental buffet)', 'Forest department permission & entry fees', 'Armed forest rangers and expert naturalist guide', 'Unlimited tea, coffee, and mineral water'],
    notIncluded: ['Tips for crew and guides', 'Alcoholic beverages (not available on board)', 'Camera fees for commercial gear', 'Domestic air tickets (Dhaka-Jessore)'],
    bestSeasons: ['winter'],
    availability: [
      { month: 1, status: 'available' },
      { month: 2, status: 'available' },
      { month: 3, status: 'limited' },
      { month: 4, status: 'closed' },
      { month: 5, status: 'closed' },
      { month: 6, status: 'closed' },
      { month: 7, status: 'closed' },
      { month: 8, status: 'closed' },
      { month: 9, status: 'closed' },
      { month: 10, status: 'limited' },
      { month: 11, status: 'available' },
      { month: 12, status: 'available' }
    ],
    reviews: [
      {
        name: 'James Harrison',
        country: 'United Kingdom 🇬🇧',
        rating: 5,
        text: 'The most extraordinary nature trip of my life. Navigating the misty mangrove canals on a silent wooden boat felt like slipping back in time. We did not see a tiger, but we saw fresh paw prints on the mud! The crew of the Banalata was outstanding, preparing delicious curry and hosting us beautifully.',
        date: new Date('2026-01-14')
      },
      {
        name: 'Chiaki Tanaka',
        country: 'Japan 🇯🇵',
        rating: 5,
        text: 'An exceptional tour. Safe, organized, and deeply eco-friendly. The naturalist guide was incredibly knowledgeable and helped me spot four distinct species of kingfishers and several saltwater crocodiles.',
        date: new Date('2026-02-05')
      },
      {
        name: 'Anika Rahman',
        country: 'Bangladesh 🇧🇩',
        rating: 4,
        text: 'নদীপথের এই ট্যুরটি সত্যিই অসাধারণ ছিল! খুব সুন্দর সার্ভিস ও চমৎকার খাবার। সুন্দরবনের নিরবতা আমাদের মুগ্ধ করেছে।',
        date: new Date('2025-12-28')
      }
    ],
    featured: true,
    published: true
  },
  {
    slug: 'coxs-bazar-surf-and-soul',
    name: 'Surf & Soul Coastal Retreat',
    destination: 'Cox\'s Bazar',
    category: 'beach',
    duration: 3,
    groupSizeMin: 2,
    groupSizeMax: 8,
    difficulty: 'easy',
    priceFrom: 18500,
    coverImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1621245842827-0248f074d28d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616860010915-f5be89304b49?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Private surf lessons with local champions', 'Luxury beachfront stay at Sayeman Beach Resort', 'Scenic sunset cruise on a premium catamaran', 'Exotic seafood gourmet tour'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival and Beachfront Sunset Cruise',
        description: 'Arrive at Cox\'s Bazar Airport. Private luxury SUV transfer to Sayeman Beach Resort. Take a stroll on the sandy shore. By late afternoon, board a premium double-decker catamaran for a sunset cruise with live soft music and fresh prawn skewers.',
        meals: 'Dinner',
        accommodation: 'Sayeman Beach Resort (Ocean View Suite)'
      },
      {
        day: 2,
        title: 'Surfing Class & Marine Drive Coastal Expedition',
        description: 'Wake up early for a 2-hour private surfing lesson led by champion local surfers at Kolatoli point. After lunch, enjoy a scenic drive down the Marine Drive highway between lush green hills and the ocean. Explore Inani coral reefs and watch the sunset.',
        meals: 'Breakfast, Lunch',
        accommodation: 'Sayeman Beach Resort (Ocean View Suite)'
      },
      {
        day: 3,
        title: 'Traditional Fishing Port & Local Weaving Shops',
        description: 'Visit the traditional moon boat fishing harbor at early morning. Watch fishermen unload fresh tuna and crabs. Explore Rakhine handloom weaving shops for premium souvenirs. Afternoon private transfer to airport.',
        meals: 'Breakfast, Lunch',
        accommodation: 'None'
      }
    ],
    included: ['2 nights premium ocean view suite', 'Airport SUV transfers', 'Catamaran private sunset cruise fee', 'Professional surf gear and certified tutor', 'Daily gourmet breakfast'],
    notIncluded: ['Main meals outside breakfast', 'Flights from Dhaka', 'Personal purchases'],
    bestSeasons: ['winter', 'summer'],
    availability: [
      { month: 1, status: 'available' },
      { month: 2, status: 'available' },
      { month: 3, status: 'available' },
      { month: 4, status: 'limited' },
      { month: 5, status: 'limited' },
      { month: 6, status: 'closed' },
      { month: 7, status: 'closed' },
      { month: 8, status: 'closed' },
      { month: 9, status: 'limited' },
      { month: 10, status: 'available' },
      { month: 11, status: 'available' },
      { month: 12, status: 'available' }
    ],
    reviews: [
      {
        name: 'Sarah Connor',
        country: 'Australia 🇦🇺',
        rating: 5,
        text: 'Cox\'s Bazar is surprisingly beautiful and untouched. Surfing here was an amazing experience, very friendly locals and incredibly long, gentle waves. The sunset cruise was high-class, and Sayeman Resort was luxurious. Recommended!',
        date: new Date('2026-03-02')
      },
      {
        name: 'Oliver Schmidt',
        country: 'Germany 🇩🇪',
        rating: 4,
        text: 'A great weekend break. Perfect organization. The Marine Drive is a masterpiece of a scenic road.',
        date: new Date('2026-02-12')
      },
      {
        name: 'Tamim Iqbal',
        country: 'Bangladesh 🇧🇩',
        rating: 5,
        text: 'লাক্সারি ও অ্যাডভেঞ্চারের অসাধারণ সমন্বয়। নদীপথকে ধন্যবাদ এত সুন্দর একটি ট্যুর উপহার দেওয়ার জন্য।',
        date: new Date('2026-01-20')
      }
    ],
    featured: true,
    published: true
  },
  {
    slug: 'sylhet-tea-and-swamp',
    name: 'Lush Emerald tea & Swamp Expedition',
    destination: 'Sylhet & Sreemangal',
    category: 'adventure',
    duration: 3,
    groupSizeMin: 2,
    groupSizeMax: 10,
    difficulty: 'easy',
    priceFrom: 14500,
    coverImage: 'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1596422846543-75c6fc18a523?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1626014903708-4127027668b1?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Kayaking in Ratargul Freshwater Swamp Forest', 'Private tea estate walk and processing session', 'Turquoise waters boat trip at Lalakhal', 'Stay at a boutique tea eco-resort'],
    itinerary: [
      {
        day: 1,
        title: 'Sylhet Arrival & Lalakhal Boat Ride',
        description: 'Pick up from Sylhet airport. Check in to the beautiful Grand Sultan Tea Resort. Late morning drive to Lalakhal river. Board a wooden engine boat to sail through crystal-clear turquoise waters bordered by rolling hills. Taste local pithe (rice cakes) on the riverbank.',
        meals: 'Lunch, Dinner',
        accommodation: 'Grand Sultan Resort Sreemangal'
      },
      {
        day: 2,
        title: 'Ratargul Swamp Forest & Sreemangal tea estates',
        description: 'Wake up early to visit Ratargul Swamp Forest. Paddle silently in small wooden dinghies inside the dense submerged evergreen forest canopy. Spot snakes and exotic birds. In the afternoon, travel to Sreemangal for a stroll in tea gardens, finishing with the famous 7-layer tea.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Grand Sultan Resort Sreemangal'
      },
      {
        day: 3,
        title: 'Lawachara Rainforest Hike & Departure',
        description: 'Trek through Lawachara National Park. Look for endangered Hoolock Gibbons in the tall bamboo canopy. Visit a traditional Khasia indigenous village to learn about betel leaf cultivation. Transfer to Sylhet airport.',
        meals: 'Breakfast, Lunch',
        accommodation: 'None'
      }
    ],
    included: ['Grand Sultan Resort stay', 'All private transportation', 'All boat and kayak rentals', 'Forest guide and entry tickets', 'Breakfast, lunch, and tea tastings'],
    notIncluded: ['Airfare to Sylhet', 'Dinner on Day 3', 'Tips'],
    bestSeasons: ['monsoon', 'winter'],
    availability: [
      { month: 1, status: 'available' },
      { month: 2, status: 'available' },
      { month: 3, status: 'available' },
      { month: 4, status: 'limited' },
      { month: 5, status: 'limited' },
      { month: 6, status: 'available' },
      { month: 7, status: 'available' },
      { month: 8, status: 'available' },
      { month: 9, status: 'available' },
      { month: 10, status: 'available' },
      { month: 11, status: 'available' },
      { month: 12, status: 'available' }
    ],
    reviews: [
      {
        name: 'Maria Dupont',
        country: 'France 🇫🇷',
        rating: 5,
        text: 'Ratargul is a mystical swamp! Kayaking under the tree branches submerged in water was an unforgettable dream. Grand Sultan Resort was extremely comfortable, and the Sreemangal tea plantation walks are beautiful. Highly recommend the monsoon season for this tour!',
        date: new Date('2025-08-10')
      },
      {
        name: 'Suresh Nair',
        country: 'India 🇮🇳',
        rating: 4,
        text: 'Very close to Meghalaya border. Sylhet has lush nature. The turquoise river of Lalakhal was majestic. Excellent guides.',
        date: new Date('2025-11-04')
      },
      {
        name: 'Kazi Farhan',
        country: 'Bangladesh 🇧🇩',
        rating: 5,
        text: 'বর্ষার সময় রাতারগুলের সৌন্দর্য অতুলনীয়। গ্র্যান্ড সুলতান হোটেলের লাক্সারি সার্ভিস ট্যুরটিকে আরও সুন্দর করেছে।',
        date: new Date('2025-07-15')
      }
    ],
    featured: true,
    published: true
  },
  {
    slug: 'rangamati-lake-and-highlands',
    name: 'Kaptai Lake & Highland Serenity',
    destination: 'Rangamati Hill Tracts',
    category: 'adventure',
    duration: 3,
    groupSizeMin: 2,
    groupSizeMax: 6,
    difficulty: 'moderate',
    priceFrom: 16800,
    coverImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Chartered boat cruise on scenic Kaptai Lake', 'Authentic tribal lunch in a local Chakma household', 'Hiking to hidden Shuvolong waterfalls', 'Overnight stay at a luxury lake cottage'],
    itinerary: [
      {
        day: 1,
        title: 'Chittagong to Rangamati & Lake Sunset',
        description: 'SUV pick up from Chittagong. Drive through scenic green hills to Rangamati. Check in to lakefront cottage. In the late afternoon, enjoy a quiet wooden boat sail on Kaptai lake during sunset, surrounded by deep blue hills.',
        meals: 'Dinner',
        accommodation: 'Kaptai Lake Eco-Lodge Private Cottage'
      },
      {
        day: 2,
        title: 'Shuvolong Waterfalls & Tribal Village Immersion',
        description: 'Wake up to misty lake views. Board a chartered speed boat to cruise across Kaptai Lake. Hike to the towering Shuvolong Waterfalls. Go ashore at a Chakma weaving island to watch women weave tribal fabrics. Enjoy an authentic bamboo-cooked lunch at a Chakma household.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Kaptai Lake Eco-Lodge Private Cottage'
      },
      {
        day: 3,
        title: 'Hanging Bridge & Chittagong Return',
        description: 'Visit the famous Hanging Bridge and the Rajbana Vihara Buddhist monastery. Take pictures at local handicraft markets. Enjoy a scenic afternoon drive back to Chittagong airport.',
        meals: 'Breakfast, Lunch',
        accommodation: 'None'
      }
    ],
    included: ['2 nights premium lake cottage', 'Private SUV transit Chittagong-Rangamati', 'All private chartered boat fees', 'Traditional Chakma lunch experience', 'All entry permits for tribal hills'],
    notIncluded: ['Flights to Chittagong', 'Tips', 'Personal expenditures'],
    bestSeasons: ['winter'],
    availability: [
      { month: 1, status: 'available' },
      { month: 2, status: 'available' },
      { month: 3, status: 'limited' },
      { month: 4, status: 'closed' },
      { month: 5, status: 'closed' },
      { month: 6, status: 'closed' },
      { month: 7, status: 'closed' },
      { month: 8, status: 'closed' },
      { month: 9, status: 'limited' },
      { month: 10, status: 'available' },
      { month: 11, status: 'available' },
      { month: 12, status: 'available' }
    ],
    reviews: [
      {
        name: 'Emily Watson',
        country: 'USA 🇺🇸',
        rating: 5,
        text: 'Rangamati is a hidden jewel. Kaptai Lake is massive and incredibly peaceful. Eating traditional bamboo chicken at a Chakma village was a highlight of my Asian trip. Highly organized and professional tour guides.',
        date: new Date('2026-01-08')
      },
      {
        name: 'Hans K.',
        country: 'Germany 🇩🇪',
        rating: 4,
        text: 'Beautiful landscape and deep cultural immersion. Clean cottages, good food, and professional coordination.',
        date: new Date('2025-12-14')
      },
      {
        name: 'Imtiaz Ahmed',
        country: 'Bangladesh 🇧🇩',
        rating: 5,
        text: 'কাপ্তাই লেকের শান্ত পানি আর পাহাড়ের সৌন্দর্য অতুলনীয়। চাকমা পরিবারের সাথে দুপুরের খাবারটি অত্যন্ত সুস্বাদু ছিল।',
        date: new Date('2025-11-20')
      }
    ],
    featured: false,
    published: true
  },
  {
    slug: 'barisal-floating-guava-markets',
    name: 'Floating Delta Waterway Odyssey',
    destination: 'Barisal River Delta',
    category: 'river',
    duration: 3,
    groupSizeMin: 2,
    groupSizeMax: 8,
    difficulty: 'easy',
    priceFrom: 12500,
    coverImage: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1542856391-010fb87dcfed?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1596207891316-23851be3cc20?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Overnight Rocket Steamer historic cruise', 'Exploring the floating guava markets by paddle boats', 'Walking through rural delta guava orchards', 'Tasting fresh river fish and delta delicacies'],
    itinerary: [
      {
        day: 1,
        title: 'Classic Rocket Steamer Night Cruise',
        description: 'Board the historic, paddle-wheeled Rocket Steamer at Dhaka Sadarghat terminal. Book a private first-class cabin. Go on the deck and watch the chaos of the river terminal fade as we sail down the massive Meghna river under the stars.',
        meals: 'Dinner',
        accommodation: 'Rocket Steamer Historic 1st Class Cabin'
      },
      {
        day: 2,
        title: 'Floating Guava Market Exploration',
        description: 'Wake up early in Barisal. Check in to delta resort. Board a small wooden boat to explore the floating guava markets of Bhimruli. Hundreds of traditional wooden canoes gather in narrow canals, buying and selling mounds of fresh green guavas. Meet local farmers and stroll in guava orchards.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Barisal Backwater Eco-Resort'
      },
      {
        day: 3,
        title: 'Nipa Palm Forests & Dhaka Return',
        description: 'Walk through nipa palm forests. Stroll in peaceful rural villages. Learn how traditional sugar juice is tapped from date trees. Board a premium modern overnight catamaran back to Dhaka, arriving at 5:00 AM the next day.',
        meals: 'Breakfast, Lunch',
        accommodation: 'None'
      }
    ],
    included: ['Dhaka-Barisal Rocket Steamer first-class cabin ticket', '1 night delta eco-resort stay', 'All delta wooden boat charters', 'All meals (Fresh local fish & coconut curries)', 'Professional local translator guide'],
    notIncluded: ['Drinks and tips', 'Dhaka local transfers', 'Personal purchases'],
    bestSeasons: ['monsoon'],
    availability: [
      { month: 1, status: 'closed' },
      { month: 2, status: 'closed' },
      { month: 3, status: 'closed' },
      { month: 4, status: 'closed' },
      { month: 5, status: 'limited' },
      { month: 6, status: 'available' },
      { month: 7, status: 'available' },
      { month: 8, status: 'available' },
      { month: 9, status: 'available' },
      { month: 10, status: 'closed' },
      { month: 11, status: 'closed' },
      { month: 12, status: 'closed' }
    ],
    reviews: [
      {
        name: 'Sophia Loren',
        country: 'Italy 🇮🇹',
        rating: 5,
        text: 'The floating guava markets are like a scenic green Venice of Asia! Life on the water is so calm and beautifully green. Traveling on the historic Rocket Steamer paddle boat was incredibly nostalgic. Highly recommended during the rainy season.',
        date: new Date('2025-08-22')
      },
      {
        name: 'Markus Weber',
        country: 'Switzerland 🇨🇭',
        rating: 5,
        text: 'Unique and completely off the beaten path. NodíPath organized the boat transitions perfectly. Outstanding local food.',
        date: new Date('2025-07-30')
      },
      {
        name: 'Farhana Hossain',
        country: 'Bangladesh 🇧🇩',
        rating: 4,
        text: 'ভাসমান পেয়ারা বাজারের সৌন্দর্য শুধু চোখে দেখেই উপভোগ করা যায়। রকেট স্টিমারের কেবিনে ভ্রমণ ছিল এক চমৎকার অভিজ্ঞতা।',
        date: new Date('2025-08-05')
      }
    ],
    featured: false,
    published: true
  },
  {
    slug: 'dhaka-mughal-heritage',
    name: 'Mughal Heritage & Chaos Tour',
    destination: 'Dhaka Heritage',
    category: 'cultural',
    duration: 1,
    groupSizeMin: 2,
    groupSizeMax: 10,
    difficulty: 'easy',
    priceFrom: 4500,
    coverImage: 'https://images.unsplash.com/photo-1567201864-473617b07e4d?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1609137144813-90d565610e75?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Touring 17th-century Lalbagh Fort', 'Traditional colorful rickshaw ride in Old Dhaka', 'Buriganga river crossing in a wooden country boat', 'Tasting authentic Kacchi Biryani'],
    itinerary: [
      {
        day: 1,
        title: 'Mughal Architecture, Spice Markets & Rickshaw art',
        description: 'Begin at 8:00 AM. Visit the incomplete Mughal masterpiece, Lalbagh Fort, and learn about the legend of Pari Bibi. Ride in a beautiful hand-painted rickshaw through Old Dhaka lanes to Shankharia Bazar (Conch Shell street). Taste premium Old Dhaka street food, explore the chaotic Sadarghat River Port, and cross the Buriganga river in a wooden rowboat. Finish with traditional mutton Kacchi Biryani.',
        meals: 'Lunch',
        accommodation: 'None'
      }
    ],
    included: ['All transportation (Rickshaws, SUV, wooden boats)', 'All historical monument entry tickets', 'Authentic Old Dhaka lunch and street snacks', 'Expert cultural historian guide', 'Unlimited bottled mineral water'],
    notIncluded: ['Hotel stay', 'Tips', 'Dinner'],
    bestSeasons: ['winter', 'summer', 'monsoon'],
    availability: [
      { month: 1, status: 'available' },
      { month: 2, status: 'available' },
      { month: 3, status: 'available' },
      { month: 4, status: 'available' },
      { month: 5, status: 'available' },
      { month: 6, status: 'available' },
      { month: 7, status: 'available' },
      { month: 8, status: 'available' },
      { month: 9, status: 'available' },
      { month: 10, status: 'available' },
      { month: 11, status: 'available' },
      { month: 12, status: 'available' }
    ],
    reviews: [
      {
        name: 'David Beck',
        country: 'UK 🇬🇧',
        rating: 5,
        text: 'Dhaka is loud, chaotic, and completely fascinating! Lalbagh Fort was a peaceful Mughal haven. The rickshaw ride through the narrow streets of Old Dhaka was a thrilling roller coaster. The Kacchi Biryani was incredibly spicy and delicious.',
        date: new Date('2026-03-10')
      },
      {
        name: 'Yuki Sato',
        country: 'Japan 🇯🇵',
        rating: 4,
        text: 'An amazing cultural day. The history guide was excellent. Riding the wooden boat at Sadarghat river terminal was intense but safe.',
        date: new Date('2026-02-18')
      },
      {
        name: 'Nadim Islam',
        country: 'Bangladesh 🇧🇩',
        rating: 5,
        text: 'পুরান ঢাকার ঐতিহ্য আর বিরিয়ানির স্বাদ সত্যিই অতুলনীয়। যারা ঢাকা ঘুরতে চান তাদের জন্য পারফেক্ট ট্যুর।',
        date: new Date('2026-01-15')
      }
    ],
    featured: false,
    published: true
  },
  {
    slug: 'sundarbans-corporate-retreat',
    name: 'Sundarbans Executive Charter',
    destination: 'The Sundarbans',
    category: 'corporate',
    duration: 3,
    groupSizeMin: 10,
    groupSizeMax: 20,
    difficulty: 'easy',
    priceFrom: 45000,
    coverImage: 'https://images.unsplash.com/photo-1608958416769-cf77d33fc9b1?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1627894483216-2138af692e2e?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Private charter of luxury motor ship MV Banalata', 'Onboard executive meeting lounge & satellite internet', 'Team-building wilderness tasks led by corporate coaches', 'Premium BBQ gala night on the vessel deck'],
    itinerary: [
      {
        day: 1,
        title: 'Executive Boarding & Planning Sessions',
        description: 'Welcome aboard the chartered MV Banalata at Khulna. Set sail. Mid-day strategic alignment meeting in the premium onboard lounge. Evening cocktail reception and deck dinner.',
        meals: 'Lunch, Dinner',
        accommodation: 'MV Banalata Private Suite'
      },
      {
        day: 2,
        title: 'Wildlife Trek & Mangrove Survivor Task',
        description: 'Forest trek at Kotka office. Conduct team survivor challenges in the grasslands. Afternoon watchtower wildlife sighting. Late evening premium deck BBQ gala night with cultural tribal performances onboard.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'MV Banalata Private Suite'
      },
      {
        day: 3,
        title: 'Dolphin Conservation Talk & Khulna Return',
        description: 'Short morning cruise to Rupsha dolphin channel. Listen to a lecture on biodiversity by forest specialists. Dock at Khulna by 4:00 PM. Airport shuttle to Jessore.',
        meals: 'Breakfast, Lunch',
        accommodation: 'None'
      }
    ],
    included: ['Full private ship charter', 'Corporate meeting logistics & gear', 'Full premium catering and live BBQ', 'Exclusive forest permits and elite guards', 'Elite coordinator and naturalist guide'],
    notIncluded: ['Individual travel insurance', 'Flights to Jessore'],
    bestSeasons: ['winter'],
    availability: [
      { month: 1, status: 'available' },
      { month: 2, status: 'available' },
      { month: 3, status: 'limited' },
      { month: 4, status: 'closed' },
      { month: 5, status: 'closed' },
      { month: 6, status: 'closed' },
      { month: 7, status: 'closed' },
      { month: 8, status: 'closed' },
      { month: 9, status: 'closed' },
      { month: 10, status: 'limited' },
      { month: 11, status: 'available' },
      { month: 12, status: 'available' }
    ],
    reviews: [
      {
        name: 'Standard Chartered HR Team',
        country: 'Bangladesh 🇧🇩',
        rating: 5,
        text: 'NodíPath provided a flawless corporate outing. The integration of high-end suites, corporate meeting space, and forest trekking was masterfully managed. The team-building tasks in the Kotka sanctuary were engaging and safe.',
        date: new Date('2026-02-10')
      }
    ],
    featured: false,
    published: true
  },
  {
    slug: 'sylhet-monsoon-tea-trail',
    name: 'Monsoon Magic Tea Estates',
    destination: 'Sylhet & Sreemangal',
    category: 'adventure',
    duration: 2,
    groupSizeMin: 2,
    groupSizeMax: 6,
    difficulty: 'easy',
    priceFrom: 9500,
    coverImage: 'https://images.unsplash.com/photo-1596422846543-75c6fc18a523?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Strolling in misty rain-drenched tea gardens', 'Kayaking in Ratargul swamp', 'Premium eco-lodge forest stay', '7-layer tea session'],
    itinerary: [
      {
        day: 1,
        title: 'Misty Tea Gardens & Rain Canopy Walk',
        description: 'Pick up from Sylhet. Walk through misty tea estates under direct monsoon clouds. Check in to premium eco-resort Sreemangal.',
        meals: 'Lunch, Dinner',
        accommodation: 'Sreemangal Luxury Eco-Resort'
      },
      {
        day: 2,
        title: 'Ratargul Kayaking & Return',
        description: 'Paddle in Ratargul swamp submerged forest. Enjoy fresh monsoon rains over the canopy. Stroll at local spice villages. Return transfer to Sylhet.',
        meals: 'Breakfast, Lunch',
        accommodation: 'None'
      }
    ],
    included: ['Boutique eco-resort room', 'All local transportation', 'Boat rental', 'Entry tickets'],
    notIncluded: ['Flights', 'Tips'],
    bestSeasons: ['monsoon'],
    availability: [
      { month: 1, status: 'closed' },
      { month: 2, status: 'closed' },
      { month: 3, status: 'closed' },
      { month: 4, status: 'limited' },
      { month: 5, status: 'available' },
      { month: 6, status: 'available' },
      { month: 7, status: 'available' },
      { month: 8, status: 'available' },
      { month: 9, status: 'available' },
      { month: 10, status: 'limited' },
      { month: 11, status: 'closed' },
      { month: 12, status: 'closed' }
    ],
    reviews: [
      {
        name: 'Lena Neumann',
        country: 'Germany 🇩🇪',
        rating: 5,
        text: 'Monsoon in Sylhet is spectacular! Everything is incredibly green and lush. Rain over the tea leaves smells amazing. The organization was flawless.',
        date: new Date('2025-07-28')
      }
    ],
    featured: false,
    published: true
  },
  {
    slug: 'coxs-bazar-corporate-gala',
    name: 'Coastal Corporate Leadership Summit',
    destination: 'Cox\'s Bazar',
    category: 'corporate',
    duration: 3,
    groupSizeMin: 12,
    groupSizeMax: 30,
    difficulty: 'easy',
    priceFrom: 38000,
    coverImage: 'https://images.unsplash.com/photo-1621245842827-0248f074d28d?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1616860010915-f5be89304b49?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Oceanfront conference hall bookings', 'Catamaran sunset networking session', 'Elite beach sports and team-building events', 'BBQ buffet gala on Sayeman private beach'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival, Conference Launch & Sunset Sail',
        description: 'Airport SUV transfer to Sayeman. Afternoon conference opening in the premium grand hall. Sunset catamaran board session with corporate speakers.',
        meals: 'Lunch, Dinner',
        accommodation: 'Sayeman Resort Premium Rooms'
      },
      {
        day: 2,
        title: 'Beach Olympics & Gala BBQ Dinner',
        description: 'Morning beach volleyball and survivor games. Afternoon strategy workshops. Elite beach-side private BBQ gala dinner under light lanterns.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Sayeman Resort Premium Rooms'
      },
      {
        day: 3,
        title: 'Rakhine Cultural Tour & Departure',
        description: 'Visit traditional Buddhist monasteries and Rakhine handicraft shops. Airport SUV transfers.',
        meals: 'Breakfast, Lunch',
        accommodation: 'None'
      }
    ],
    included: ['Sayeman Beach Resort premium rooms', 'Exclusive conference hall booking & AV', 'Catamaran cruise & deck drinks', 'Gala Beach BBQ and sports logistics', 'All private coordination'],
    notIncluded: ['Airfares', 'Tips'],
    bestSeasons: ['winter', 'summer'],
    availability: [
      { month: 1, status: 'available' },
      { month: 2, status: 'available' },
      { month: 3, status: 'available' },
      { month: 4, status: 'available' },
      { month: 5, status: 'limited' },
      { month: 6, status: 'closed' },
      { month: 7, status: 'closed' },
      { month: 8, status: 'closed' },
      { month: 9, status: 'limited' },
      { month: 10, status: 'available' },
      { month: 11, status: 'available' },
      { month: 12, status: 'available' }
    ],
    reviews: [
      {
        name: 'Chevron Bangladesh Leadership',
        country: 'Bangladesh 🇧🇩',
        rating: 5,
        text: 'NodíPath executed an incredibly smooth leadership summit. Beach Gala BBQ was premium, excellent acoustics, delicious lobster, and very helpful staff.',
        date: new Date('2026-02-15')
      }
    ],
    featured: false,
    published: true
  },
  {
    slug: 'barisal-monsoon-floating-market',
    name: 'Floating Market Weekend Escape',
    destination: 'Barisal River Delta',
    category: 'river',
    duration: 2,
    groupSizeMin: 2,
    groupSizeMax: 6,
    difficulty: 'easy',
    priceFrom: 8500,
    coverImage: 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1596207891316-23851be3cc20?q=80&w=800&auto=format&fit=crop'
    ],
    highlights: ['Exploring guava markets on wooden boats', 'Cycling on delta village muddy paths', 'Gourmet local coconut curry lunch'],
    itinerary: [
      {
        day: 1,
        title: 'Delta Resort Check-in & Backwater Canoe Sail',
        description: 'SUV pick up from Barisal river port. Check in to backwater resort. Peaceful evening canoe sailing in narrow water channels.',
        meals: 'Lunch, Dinner',
        accommodation: 'Barisal Riverfront Cottage'
      },
      {
        day: 2,
        title: 'Floating Guava Markets & Dhaka Return',
        description: 'Wake up early. Stroll on BHIMRULI floating market. Taste freshly harvested guavas. Late afternoon premium cruise ticket to Dhaka.',
        meals: 'Breakfast, Lunch',
        accommodation: 'None'
      }
    ],
    included: ['Cottage stay', 'All boat and SUV rentals', 'Breakfast, lunch, dinner curries', 'Local coordinator'],
    notIncluded: ['Rocket steamer/launch tickets', 'Tips'],
    bestSeasons: ['monsoon'],
    availability: [
      { month: 1, status: 'closed' },
      { month: 2, status: 'closed' },
      { month: 3, status: 'closed' },
      { month: 4, status: 'closed' },
      { month: 5, status: 'limited' },
      { month: 6, status: 'available' },
      { month: 7, status: 'available' },
      { month: 8, status: 'available' },
      { month: 9, status: 'available' },
      { month: 10, status: 'closed' },
      { month: 11, status: 'closed' },
      { month: 12, status: 'closed' }
    ],
    reviews: [
      {
        name: 'Clara Oswald',
        country: 'UK 🇬🇧',
        rating: 5,
        text: 'A gorgeous weekend escape. Bhutan and Nepal are popular, but the rivers of Barisal are truly a hidden treasure of Asia. The floating boats ofBhimbuli were exceptionally photogenic.',
        date: new Date('2025-08-11')
      }
    ],
    featured: false,
    published: true
  }
];

const blogPostsData = [
  {
    slug: 'best-time-to-visit-bangladesh',
    title: 'The Ultimate Guide: Best Time to Visit Bangladesh',
    excerpt: 'Understanding Bangladesh\'s distinct six seasons and planning your trip for tigers, tea estates, or floating markets.',
    content: `# The Ultimate Guide: Best Time to Visit Bangladesh

Bangladesh is a land of incredible natural beauty, boasting six distinct seasons—a characteristic that makes it uniquely dynamic for travelers. Unlike more mainstream destinations in Asia, the right time to visit Bangladesh depends entirely on **what** you want to experience. 

Whether you are looking to track the Royal Bengal Tiger in the misty channels of the Sundarbans, surf the waves of Cox’s Bazar, trek the green highlands of Rangamati, or sail through the floating guava markets of Barisal, this comprehensive guide will help you schedule your perfect delta expedition.

---

## 1. Winter (November to February): The Golden Season for Wildlife & Coastlines

For most international travelers, winter is the absolute best window to visit. During these months, the blistering summer heat and heavy monsoon rains give way to dry, pleasant weather with temperatures ranging from **15°C to 25°C**. 

### Why Winter is Perfect:
* **The Sundarbans**: The water channels are calm, and misty morning conditions are ideal for wildlife spotting. Tigers frequently come down to the muddy riverbanks to bask in the warm winter sun.
* **Cox’s Bazar & Rangamati**: The sea is crystal clear and safe for surfing or swimming. Kaptai Lake is incredibly calm and perfect for long day cruises.
* **Birdwatching**: Millions of migratory birds from Siberia make the delta wetlands (Haors) their home, creating an unparalleled paradise for birdwatchers.

*Travel Tip: Winter is peak domestic travel season. Booking premium resorts and flight connections at least two months in advance is essential.*

---

## 2. Monsoon (June to September): The Living Emerald Delta

While mainstream travel media warns against monsoons, adventure travelers and photographers know that the monsoon is when Bangladesh is at its most spectacular. This is the season when the delta truly comes alive.

### Why Monsoon is Magical:
* **Barisal\'s Floating Guava Markets**: Life on the river delta becomes a green water-world. The floating markets of Bhimruli and Swarupkathi operate at peak capacity, with hundreds of wooden boats laden with fresh, bright-green guavas.
* **Sylhet\'s Waterfalls & Tea Estates**: The tea plantations are blanked in intense emerald hues, and rain-fed mountain waterfalls like Bichanakundi and Jaflong roar with pristine, crystal-clear water from the Meghalaya mountains.
* **Swamp Forests**: Ratargul Freshwater Swamp Forest is completely submerged, allowing you to paddle small wooden canoes directly under the forest canopy—a truly mystical experience.

*Travel Tip: Travel during monsoon requires high-quality waterproof jackets, professional dry-bags for cameras, and a flexible itinerary, as heavy rain can occasionally delay domestic boat transfers.*

---

## 3. Summer & Pre-Monsoon (March to May): The Season of Abundance

This is the transition season, characterized by warm weather (28°C to 35°C) and the arrival of delicious exotic summer fruits like mangoes, jackfruits, and litchis. 

### Why Visit in Summer:
* **The Honey Harvest**: In April, the forest department permits local honey collectors (*Mowals*) to enter the Sundarbans to harvest wild forest honey. Joining these expeditions is one of Asia\'s most unique adventure experiences.
* **Cultural Festivals**: The Bengali New Year (*Pohela Boishakh*) falls on April 14. The entire country erupts in vibrant parades, traditional music, and colorful street fairs—especially in Dhaka and the Chittagong Hill Tracts.

---

## Seasonal Summary Table

| Destination | Best Season | Highlights | Recommended Tour |
| :--- | :--- | :--- | :--- |
| **Sundarbans** | November – February | Tiger spotting, river cruises | [Misty Mangrove Tiger Safari](/tours/sundarbans-tiger-safari) |
| **Cox\'s Bazar** | October – March | Surfing, sunset cruises, marine drive | [Surf & Soul Coastal Retreat](/tours/coxs-bazar-surf-and-soul) |
| **Sylhet** | July – September (Monsoon) | Waterfalls, kayaking, swamp forest | [Lush Emerald Tea & Swamp Expedition](/tours/sylhet-tea-and-swamp) |
| **Barisal** | July – September (Monsoon) | Floating guava markets, backwaters | [Floating Delta Waterway Odyssey](/tours/barisal-floating-guava-markets) |
| **Rangamati** | October – February | Kayaking, tribal culture, lake cruises | [Kaptai Lake & Highland Serenity](/tours/rangamati-lake-and-highlands) |

Whenever you choose to visit, Bangladesh promises raw, authentic, and unforgettable adventures. Contact **NodíPath** today to map out a custom seasonal itinerary tailored to your passions!`,
    coverImage: 'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=800&auto=format&fit=crop',
    category: 'Guides',
    tags: ['Travel Tips', 'Seasons', 'Wildlife'],
    readTime: 6,
    published: true
  },
  {
    slug: 'essential-packing-list-for-sundarbans',
    title: 'Essential Packing List for a Sundarbans River Cruise',
    excerpt: 'The complete packing guide for heading into the world\'s largest mangrove forest. Clothing, gear, and safety essentials.',
    content: `# Essential Packing List for a Sundarbans River Cruise

Heading into the world's largest mangrove forest is an exhilarating experience, but it requires careful preparation. The Sundarbans is a remote, wild ecosystem completely cut off from modern conveniences. Once your cruise ship weighs anchor from Khulna and enters the deep channels, there are no supermarkets, pharmacies, or mobile networks.

To ensure a safe, comfortable, and memorable tiger safari, we have compiled the ultimate packing list based on a decade of guiding premium expeditions in the mangrove.

---

## 1. Smart Clothing: The Rules of the Forest

Trekking through the Sundarbans involves walking through narrow muddy paths, thick forest brush, and open grasslands. What you wear is your first line of defense against the elements and insects.

* **Neutral Forest Colors**: **Avoid bright clothing** like red, yellow, or white. Bright colors startle the wildlife and make you highly visible. Pack earth tones like forest green, khaki, olive, and brown.
* **Long Sleeves & Lightweight Trousers**: Mosquitoes and forest leeches are common in the dense brush. Wear breathable, quick-dry long-sleeved shirts and full-length trousers to protect your skin.
* **Sturdy Trail Walking Shoes**: While you will spend most of your time on the cruise ship, jungle treks involve muddy trails and damp mangrove roots. Bring lightweight, waterproof hiking shoes or running trainers with good grip.
* **Wide-brimmed Safari Hat**: The sun can be intense on the open deck of the ship and during walking treks. A wide-brimmed safari hat with a chin strap is essential.

---

## 2. Essential Gear for Wildlife & Photography

The Sundarbans is a haven for high-end photography. The misty light, active birdlife, and potential predator encounters require the right gear to capture properly.

* **Binoculars**: This is the single most important tool! Wildlife spotting is often at a distance across wide rivers. A high-quality pair of 8x42 or 10x42 binoculars will dramatically enhance your experience.
* **Telephoto Camera Lens**: To capture spotted deer, crocodiles, or tigers, a lens with a focal length of at least 300mm (or 400mm+) is highly recommended.
* **Waterproof Dry Bags**: High-humidity mist in the morning and splashes during wooden boat rowing can damage electronic gear. Store your cameras and lenses in dry-sealed bags when not in use.
* **Power Banks**: While premium ships like the *MV Banalata* have cabin generator power, having a high-capacity power bank is highly useful during long outdoor hikes.

---

## 3. Health & Personal Safety Items

Remote jungle expeditions mean you must carry your own health essentials.

* **High-Strength Insect Repellent**: Bring a premium repellent containing DEET (at least 30% concentration) or Picaridin to keep mosquitoes away.
* **Reef-Safe Sunscreen**: Sun protection is vital during deck cruises.
* **Personal Medication & First Aid**: While NodíPath ships carry comprehensive first-aid kits and emergency oxygen, bring your own supply of motion sickness pills, anti-diarrhea tablets, rehydration salts, and personal prescriptions.
* **Quiet Footsteps & Forest Conduct**: The best thing you can pack is a quiet attitude. Wildlife in the Sundarbans is highly sensitive to noise. Silence on the wooden boats and during treks is the absolute key to spotting the Royal Bengal Tiger.

By packing smart and following these guidelines, you will be fully prepared to immerse yourself in one of Earth's last pristine wilderness frontiers. Safe travels, explorers!`,
    coverImage: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800&auto=format&fit=crop',
    category: 'Preparation',
    tags: ['Packing', 'Sundarbans', 'Adventure'],
    readTime: 5,
    published: true
  },
  {
    slug: 'exploring-floating-guava-markets-barisal',
    title: 'Sailing the Green Delta: A Guide to Barisal\'s Floating Markets',
    excerpt: 'A deep plunge into Asia\'s unique floating guava markets. How to get there, cultural etiquette, and photography insights.',
    content: `# Sailing the Green Delta: A Guide to Barisal's Floating Markets

Deep within the southern delta of Bangladesh lies Barisal, a fertile water-world where sprawling river networks form the veins of daily life. During the monsoon season (July to September), this delta transforms into a lush green kingdom. The main highlight of this seasonal transformation is the legendary **Floating Guava Markets of Bhimruli**.

For travelers seeking a glimpse of authentic, untouched rural Asia, sailing through these narrow, palm-fringed canals is a dream come true. Here is your ultimate travel guide to navigating the floating markets of the Barisal river delta.

---

## 1. The Heritage of Bhimruli: Life on the Water

For over a century, farmers in the southern villages of Barisal (Bhimruli, Kirtipasha, Swarupkathi) have cultivated massive orchards of guavas (*called Bengal Apples*). Because the region is a web of marshlands and rivers, transporting these heavy fruits by road is impossible. 

Instead, the farmers harvest guavas directly into traditional wooden canoes (*Noukas*) and paddle them to Bhimruli canal. Here, a floating marketplace of extraordinary color and energy takes shape. Hundreds of boats gather in a narrow canal hub, loaded with bright-green guavas, transitioning seamlessly from farmer to wholesale merchant.

---

## 2. Navigating the Delta: How to Experience the Market

### Boarding a Traditional Canoe:
The absolute best way to experience the market is to charter a small wooden paddle boat. Unlike large motor launches, these silent canoes can navigate deep into the narrow guava canals. Paddling under hanging guava branches, listening to the soft splash of the oars, and greeting local farmers is a deeply meditative experience.

### Exploring the Backwaters:
The journey doesn\'t end at the market. Beyond Bhimruli canal, the delta is lined with quiet villages, historic brick mansions, and local processing stations where guavas are packed into bamboo baskets. Strolling through these palm-shaded lanes reveals a slow-paced lifestyle governed entirely by the tides.

---

## 3. Cultural Etiquette & Photography Insights

As a traveler, it is critical to remember that this is a working marketplace, not a staged tourist show. The farmers are hard at work trying to earn their living.

* **Support Local Farmers**: While farmers will gladly offer you fresh guavas to taste, always buy some guavas from them. A basket of fresh guavas costs less than a dollar, and it is a wonderful gesture of support.
* **Ask Before Taking Portraits**: Bangladeshi people are incredibly hospitable and friendly, and they usually love being photographed. However, always show respect by making eye contact and asking (*"Chobi Tuli?"*) before snapping a portrait.
* **Silence is Golden**: The quiet charm of the delta backwaters is its greatest asset. Avoid playing loud music or making loud noises. Let the natural sounds of the river, birds, and palm trees guide your journey.

The floating delta markets of Barisal represent the very soul of rural Bangladesh. It is a world of green tranquility and incredible river heritage that will stay with you forever. Sail with **NodíPath** this monsoon to experience Asia\'s hidden paradise firsthand!`,
    coverImage: 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?q=80&w=800&auto=format&fit=crop',
    category: 'Culture',
    tags: ['Barisal', 'Delta', 'Monsoon'],
    readTime: 6,
    published: true
  }
];

const galleryImagesData = [
  { url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800&auto=format&fit=crop', destination: 'Sundarbans', caption: 'Lush mangrove canopy from an aerial view at sunset.', photographer: 'Robert Vance', order: 1 },
  { url: 'https://images.unsplash.com/photo-1608958416769-cf77d33fc9b1?q=80&w=800&auto=format&fit=crop', destination: 'Sundarbans', caption: 'Morning mist floating over the narrow tiger channels.', photographer: 'Zahid Hasan', order: 2 },
  { url: 'https://images.unsplash.com/photo-1627894483216-2138af692e2e?q=80&w=800&auto=format&fit=crop', destination: 'Sundarbans', caption: 'Spotted deer grazing at Kotka wildlife sanctuary.', photographer: 'NodíPath Guide', order: 3 },
  { url: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?q=80&w=800&auto=format&fit=crop', destination: 'Cox\'s Bazar', caption: 'A traditional moon-shaped fishing boat on the golden sand.', photographer: 'Ahmed Razib', order: 4 },
  { url: 'https://images.unsplash.com/photo-1621245842827-0248f074d28d?q=80&w=800&auto=format&fit=crop', destination: 'Cox\'s Bazar', caption: 'Surfers catching the pristine sunset waves of Inani Beach.', photographer: 'Lisa Kudrow', order: 5 },
  { url: 'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=800&auto=format&fit=crop', destination: 'Sylhet', caption: 'Lush green tea pickers working in the Sreemangal gardens.', photographer: 'Tasnim Kabir', order: 6 },
  { url: 'https://images.unsplash.com/photo-1596422846543-75c6fc18a523?q=80&w=800&auto=format&fit=crop', destination: 'Sylhet', caption: 'Submerged trees at Ratargul freshwater swamp forest.', photographer: 'NodíPath Guide', order: 7 },
  { url: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800&auto=format&fit=crop', destination: 'Rangamati', caption: 'Kaptai Lake reflecting the serene blue highlands.', photographer: 'Jamil Akhter', order: 8 },
  { url: 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?q=80&w=800&auto=format&fit=crop', destination: 'Barisal', caption: 'Traditional wooden canoes loaded with guavas at Bhimruli market.', photographer: 'Rahat Chowdhury', order: 9 },
  { url: 'https://images.unsplash.com/photo-1596207891316-23851be3cc20?q=80&w=800&auto=format&fit=crop', destination: 'Barisal', caption: 'A local canal bordered by lush green coconut palms.', photographer: 'NodíPath Guide', order: 10 },
  { url: 'https://images.unsplash.com/photo-1567201864-473617b07e4d?q=80&w=800&auto=format&fit=crop', destination: 'Dhaka', caption: 'The stunning Mughal architecture of Lalbagh Fort in spring.', photographer: 'Faisal Mahmud', order: 11 },
  { url: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop', destination: 'Dhaka', caption: 'A beautifully decorated hand-painted rickshaw waiting at a corner.', photographer: 'Steve McCurry', order: 12 }
];

async function seed() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nodipath';
    console.log(`Connecting to MongoDB at: ${mongoUri}`);
    
    let isMongoConnected = false;
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2000 });
      console.log('MongoDB connection successful.');
      isMongoConnected = true;
    } catch (connErr) {
      console.log('⚠️ MongoDB server is not running. Seeding local JSON files instead...');
      global.useLocalJSONDb = true;
    }

    // Clear existing data
    console.log('Clearing existing data...');
    await Destination.deleteMany({});
    await Tour.deleteMany({});
    await BlogPost.deleteMany({});
    await GalleryImage.deleteMany({});
    await Admin.deleteMany({});
    console.log('Collection clearing done.');

    // Insert Destinations
    console.log('Seeding destinations...');
    await Destination.insertMany(destinationsData);
    console.log(`Successfully seeded ${destinationsData.length} destinations.`);

    // Insert Tours
    console.log('Seeding tours...');
    await Tour.insertMany(toursData);
    console.log(`Successfully seeded ${toursData.length} tours.`);

    // Insert Blog Posts
    console.log('Seeding blog posts...');
    await BlogPost.insertMany(blogPostsData);
    console.log(`Successfully seeded ${blogPostsData.length} blog posts.`);

    // Insert Gallery Images
    console.log('Seeding gallery images...');
    await GalleryImage.insertMany(galleryImagesData);
    console.log(`Successfully seeded ${galleryImagesData.length} gallery images.`);

    // Seed Admin User
    console.log('Seeding admin user...');
    const adminEmail = process.env.ADMIN_EMAIL || 'huillah32@gmail.com';
    const adminPassword = process.env.ADMIN_PASSWORD || '22334455';
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(adminPassword, salt);
    
    await Admin.create({
      email: adminEmail,
      passwordHash
    });
    console.log(`Successfully seeded admin user: ${adminEmail}`);

    console.log('Data Seeding Completed Successfully! 🌟');
    
    if (isMongoConnected) {
      await mongoose.connection.close();
      console.log('MongoDB connection closed.');
    }
  } catch (error) {
    console.error('Seeding process failed:', error);
  }
}

seed();
