export interface Property {
  id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  propertyType: "House" | "Apartment" | "Condo";
  description: string;
  features: string[];
  images: string[];
  agent: {
    name: string;
    email: string;
    phone: string;
    avatar: string;
  };
}

export const allProperties: Property[] = [
  {
    id: "1",
    address: "123 Maple St",
    city: "Springfield",
    state: "IL",
    zip: "62704",
    price: 350000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2400,
    propertyType: "House",
    description: "Charming family home in a quiet suburban neighborhood. Features a spacious backyard, a newly renovated kitchen, and a two-car garage. Perfect for a growing family.",
    features: ["Hardwood Floors", "Fenced Yard", "Granite Countertops", "Fireplace", "Deck"],
    images: ["https://placehold.co/1200x800.png", "https://placehold.co/1200x800.png", "https://placehold.co/1200x800.png"],
    agent: {
      name: "Alice Johnson",
      email: "alice.j@realestate.com",
      phone: "(555) 123-4567",
      avatar: "https://placehold.co/128x128.png",
    },
  },
  {
    id: "2",
    address: "456 Oak Ave, Apt 5B",
    city: "Metropolis",
    state: "NY",
    zip: "10001",
    price: 850000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    propertyType: "Apartment",
    description: "Modern apartment in the heart of the city with stunning skyline views. Includes access to a rooftop pool and fitness center. Floor-to-ceiling windows provide abundant natural light.",
    features: ["City View", "Rooftop Deck", "Fitness Center", "Concierge Service", "Modern Appliances"],
    images: ["https://placehold.co/1200x800.png", "https://placehold.co/1200x800.png"],
    agent: {
      name: "Bob Williams",
      email: "bob.w@realestate.com",
      phone: "(555) 234-5678",
      avatar: "https://placehold.co/128x128.png",
    },
  },
  {
    id: "3",
    address: "789 Pine Ln, Unit 201",
    city: "Sunnyvale",
    state: "CA",
    zip: "94087",
    price: 650000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1500,
    propertyType: "Condo",
    description: "Stylish condo with an open floor plan and private balcony. Located in a vibrant community with easy access to shopping, dining, and public transit. Community amenities include a pool and clubhouse.",
    features: ["Private Balcony", "Community Pool", "Open Floor Plan", "In-unit Laundry", "Gated Community"],
    images: ["https://placehold.co/1200x800.png", "https://placehold.co/1200x800.png"],
    agent: {
      name: "Charlie Brown",
      email: "charlie.b@realestate.com",
      phone: "(555) 345-6789",
      avatar: "https://placehold.co/128x128.png",
    },
  },
  {
    id: "4",
    address: "101 Birch Rd",
    city: "Rivertown",
    state: "TX",
    zip: "78701",
    price: 420000,
    bedrooms: 5,
    bathrooms: 4,
    sqft: 3200,
    propertyType: "House",
    description: "Spacious two-story home perfect for entertaining. Features a large game room, a media room, and a gourmet kitchen with a large island. The backyard oasis includes a covered patio and custom pool.",
    features: ["Game Room", "Media Room", "Gourmet Kitchen", "Swimming Pool", "Covered Patio"],
    images: ["https://placehold.co/1200x800.png", "https://placehold.co/1200x800.png", "https://placehold.co/1200x800.png"],
    agent: {
      name: "Diana Prince",
      email: "diana.p@realestate.com",
      phone: "(555) 456-7890",
      avatar: "https://placehold.co/128x128.png",
    },
  },
  {
    id: "5",
    address: "212 Elm St, Suite 1500",
    city: "Coast City",
    state: "FL",
    zip: "33130",
    price: 1200000,
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2000,
    propertyType: "Apartment",
    description: "Luxurious penthouse apartment with breathtaking ocean views from every room. This exclusive residence offers premium finishes, a chef's kitchen, and smart home technology throughout.",
    features: ["Ocean View", "Smart Home System", "Chef's Kitchen", "Walk-in Closets", "24/7 Security"],
    images: ["https://placehold.co/1200x800.png"],
    agent: {
      name: "Eve Adams",
      email: "eve.a@realestate.com",
      phone: "(555) 567-8901",
      avatar: "https://placehold.co/128x128.png",
    },
  },
  {
    id: "6",
    address: "333 Cedar Blvd",
    city: "Mountain View",
    state: "CO",
    zip: "80401",
    price: 780000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2800,
    propertyType: "House",
    description: "Beautiful modern home with rustic charm, nestled at the base of the mountains. Enjoy panoramic views from the expansive deck. The open-concept living space is perfect for cozy nights by the fire.",
    features: ["Mountain View", "Large Deck", "Vaulted Ceilings", "Stone Fireplace", "Hiking Trail Access"],
    images: ["https://placehold.co/1200x800.png", "https://placehold.co/1200x800.png"],
    agent: {
      name: "Frank Castle",
      email: "frank.c@realestate.com",
      phone: "(555) 678-9012",
      avatar: "https://placehold.co/128x128.png",
    },
  },
];
