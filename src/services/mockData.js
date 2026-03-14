const imageSet = {
  skyline:
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  loft:
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  lounge:
    'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
  kitchen:
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
  villa:
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80',
  pool:
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
  bedroom:
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
  balcony:
    'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=900&q=80',
  garden:
    'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=900&q=80',
  bathroom:
    'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80',
};

export const demoUsers = {
  customer: {
    id: 'user-customer',
    name: 'Mia Carter',
    email: 'customer@propvision.ai',
    password: 'customer123',
    avatar: 'MC',
    role: 'customer',
  },
  agent: {
    id: 'user-agent',
    name: 'Arjun Mehta',
    email: 'agent@propvision.ai',
    password: 'agent123',
    avatar: 'AM',
    role: 'agent',
  },
};

export const defaultSearchFilters = {
  propertyType: 'all',
  priceRange: 'all',
  minRating: 0,
  amenity: 'all',
};

export const seedProperties = [
  {
    id: 'property-azure-cove',
    title: 'Azure Cove Residences',
    location: 'Indiranagar, Bengaluru',
    price: 72000,
    billingPeriod: 'month',
    rating: 4.92,
    reviewCount: 148,
    propertyType: 'Apartment',
    heroImage: imageSet.loft,
    images: [imageSet.loft, imageSet.lounge, imageSet.kitchen, imageSet.balcony],
    description:
      'Sunlit designer apartment with an oversized balcony, wellness amenities, and a hospitality-led lobby experience.',
    amenities: ['balcony', 'housekeeping', 'natural light', 'gym', 'workspace'],
    aiSummary: {
      roomType: 'Bedroom',
      propertyCategory: 'Luxury Apartment',
      cleanliness: 'High',
      ventilation: 'Excellent',
      dimensions: '1480 sq ft',
      features: ['balcony', 'natural light', 'oak finishes'],
    },
  },
  {
    id: 'property-marin-villa',
    title: 'Marin Garden Villa',
    location: 'ECR, Chennai',
    price: 155000,
    billingPeriod: 'month',
    rating: 4.88,
    reviewCount: 94,
    propertyType: 'Villa',
    heroImage: imageSet.villa,
    images: [imageSet.villa, imageSet.pool, imageSet.garden, imageSet.bedroom],
    description:
      'Private villa compound with landscaped garden, pool deck, and airy indoor-outdoor planning for family living.',
    amenities: ['pool', 'garden', 'villa', 'parking', 'pet friendly'],
    aiSummary: {
      roomType: 'Living Room',
      propertyCategory: 'Individual Villa',
      cleanliness: 'High',
      ventilation: 'Good',
      dimensions: '3200 sq ft',
      features: ['pool', 'garden', 'cross ventilation'],
    },
  },
  {
    id: 'property-skyline-suites',
    title: 'Skyline Signature Suites',
    location: 'Banjara Hills, Hyderabad',
    price: 98000,
    billingPeriod: 'month',
    rating: 4.85,
    reviewCount: 121,
    propertyType: 'Penthouse',
    heroImage: imageSet.skyline,
    images: [imageSet.skyline, imageSet.lounge, imageSet.kitchen, imageSet.bathroom],
    description:
      'Premium penthouse floorplate with concierge services, high-end finishes, and dramatic skyline glazing.',
    amenities: ['luxury', 'concierge', 'city view', 'housekeeping', 'balcony'],
    aiSummary: {
      roomType: 'Living Room',
      propertyCategory: 'Penthouse',
      cleanliness: 'High',
      ventilation: 'Excellent',
      dimensions: '2240 sq ft',
      features: ['city view', 'double-height ceiling', 'balcony'],
    },
  },
  {
    id: 'property-terrace-loft',
    title: 'Terrace Loft Collective',
    location: 'Koramangala, Bengaluru',
    price: 64000,
    billingPeriod: 'month',
    rating: 4.74,
    reviewCount: 83,
    propertyType: 'Loft',
    heroImage: imageSet.lounge,
    images: [imageSet.lounge, imageSet.kitchen, imageSet.bedroom, imageSet.balcony],
    description:
      'A modern loft with smart storage, large social kitchen, and a terrace corner designed for work-from-home comfort.',
    amenities: ['balcony', 'workspace', 'furnished', 'metro access', 'security'],
    aiSummary: {
      roomType: 'Kitchen',
      propertyCategory: 'Loft',
      cleanliness: 'Medium',
      ventilation: 'Good',
      dimensions: '1320 sq ft',
      features: ['open kitchen', 'terrace edge', 'storage wall'],
    },
  },
  {
    id: 'property-orchard-house',
    title: 'Orchard Courtyard House',
    location: 'Whitefield, Bengaluru',
    price: 89000,
    billingPeriod: 'month',
    rating: 4.79,
    reviewCount: 67,
    propertyType: 'Townhouse',
    heroImage: imageSet.garden,
    images: [imageSet.garden, imageSet.bedroom, imageSet.bathroom, imageSet.kitchen],
    description:
      'Quiet courtyard home with garden-facing bedrooms, subtle luxury finishes, and resort-style shared amenities.',
    amenities: ['garden', 'clubhouse', 'balcony', 'family friendly', 'security'],
    aiSummary: {
      roomType: 'Bedroom',
      propertyCategory: 'Townhouse',
      cleanliness: 'High',
      ventilation: 'Good',
      dimensions: '1960 sq ft',
      features: ['garden', 'family layout', 'daylight'],
    },
  },
  {
    id: 'property-harbor-stay',
    title: 'Harbor Stay Residences',
    location: 'Pallavaram, Chennai',
    price: 51000,
    billingPeriod: 'month',
    rating: 4.68,
    reviewCount: 54,
    propertyType: 'Apartment',
    heroImage: imageSet.balcony,
    images: [imageSet.balcony, imageSet.bedroom, imageSet.kitchen, imageSet.bathroom],
    description:
      'Clean-lined apartment community with housekeeping support, transit convenience, and breezy corner balconies.',
    amenities: ['housekeeping', 'balcony', 'lift', 'parking', 'security'],
    aiSummary: {
      roomType: 'Balcony',
      propertyCategory: 'Apartment',
      cleanliness: 'High',
      ventilation: 'Good',
      dimensions: '1180 sq ft',
      features: ['balcony', 'clean surfaces', 'corner unit'],
    },
  },
];

const roomTypePool = ['Bedroom', 'Living Room', 'Kitchen', 'Balcony', 'Bathroom'];
const propertyCategoryPool = ['Luxury Apartment', 'Individual Villa', 'Townhouse', 'Penthouse'];
const cleanlinessPool = ['High', 'High', 'Medium'];
const ventilationPool = ['Excellent', 'Good', 'Good'];

function matchesPriceRange(property, priceRange) {
  if (priceRange === 'all') return true;
  if (priceRange === 'budget') return property.price < 60000;
  if (priceRange === 'premium') return property.price >= 60000 && property.price < 100000;
  if (priceRange === 'ultra') return property.price >= 100000;
  return true;
}

export function buildSearchOptions(properties) {
  return {
    propertyTypes: ['all', ...new Set(properties.map((item) => item.propertyType))],
    amenities: ['all', ...new Set(properties.flatMap((item) => item.amenities))],
  };
}

export function buildSearchResults({ query, filters, properties }) {
  const normalizedQuery = query.trim().toLowerCase();

  return properties.filter((property) => {
    const queryMatch =
      !normalizedQuery ||
      property.title.toLowerCase().includes(normalizedQuery) ||
      property.location.toLowerCase().includes(normalizedQuery) ||
      property.description.toLowerCase().includes(normalizedQuery) ||
      property.amenities.some((amenity) => amenity.toLowerCase().includes(normalizedQuery)) ||
      property.aiSummary.features.some((feature) =>
        feature.toLowerCase().includes(normalizedQuery)
      ) ||
      property.aiSummary.propertyCategory.toLowerCase().includes(normalizedQuery);

    const typeMatch =
      filters.propertyType === 'all' || property.propertyType === filters.propertyType;
    const amenityMatch =
      filters.amenity === 'all' || property.amenities.includes(filters.amenity);
    const ratingMatch = property.rating >= Number(filters.minRating || 0);
    const priceMatch = matchesPriceRange(property, filters.priceRange);

    return queryMatch && typeMatch && amenityMatch && ratingMatch && priceMatch;
  });
}

export function buildUploadResponse(files) {
  return files.map((file, index) => ({
    id: `upload-${Date.now()}-${index}`,
    name: file.name,
    size: file.size,
    preview: URL.createObjectURL(file),
    status: 'uploaded',
  }));
}

function randomFrom(values, index) {
  return values[index % values.length];
}

function createAnalysisItem(file, index) {
  const features = [
    randomFrom(['balcony', 'natural light', 'storage wall', 'pool view'], index),
    randomFrom(['ventilated layout', 'marble finishes', 'garden edge', 'housekeeping'], index + 1),
  ];

  return {
    id: file.id,
    image: file.preview,
    name: file.name,
    roomType: randomFrom(roomTypePool, index),
    propertyCategory: randomFrom(propertyCategoryPool, index + 1),
    cleanliness: randomFrom(cleanlinessPool, index + 2),
    ventilation: randomFrom(ventilationPool, index + 3),
    dimensions: `${12 + index}x${14 + index} ft`,
    features,
    confidence: 89 + (index % 8),
  };
}

export function generateAnalysisFromUploads(files) {
  const items = files.map(createAnalysisItem);
  const primary = items[0] || {
    roomType: 'Bedroom',
    propertyCategory: 'Luxury Apartment',
    cleanliness: 'High',
    ventilation: 'Good',
    dimensions: '12x14 ft',
    features: ['balcony', 'natural light'],
  };

  return {
    items,
    summary: {
      roomType: primary.roomType,
      propertyCategory: primary.propertyCategory,
      cleanliness: primary.cleanliness,
      ventilation: primary.ventilation,
      dimensions: '1840 sq ft',
      features: [...new Set(items.flatMap((item) => item.features))].slice(0, 5),
    },
    generatedDescription:
      'AI generated a premium listing narrative highlighting daylight, ventilation, and lifestyle amenities from the uploaded imagery.',
  };
}

export function buildPublishedProperty({ analysis, uploadedFiles, agent }) {
  const summary = analysis.summary;
  const firstImage = uploadedFiles[0]?.preview || imageSet.loft;

  return {
    id: `property-${Date.now()}`,
    title: `${summary.propertyCategory} by ${agent?.name || 'Agent Studio'}`,
    location: 'New Launch, Bengaluru',
    price: 87000,
    billingPeriod: 'month',
    rating: 4.9,
    reviewCount: 12,
    propertyType: summary.propertyCategory,
    heroImage: firstImage,
    images: uploadedFiles.map((file) => file.preview),
    description:
      analysis.generatedDescription ||
      'Freshly published AI-assisted listing with modern styling, strong daylight, and a hospitality-first amenity mix.',
    amenities: summary.features,
    aiSummary: summary,
  };
}

export function mockAnalyze(images) {
  return Promise.resolve(
    images.map((image, index) => ({
      id: image.id,
      preview: image.preview,
      name: image.name,
      roomType: randomFrom(roomTypePool, index),
      style: randomFrom(['Modern', 'Minimalist', 'Scandinavian'], index),
      clutterScore: 1.2 + index,
      confidence: 90 + index,
    }))
  );
}
