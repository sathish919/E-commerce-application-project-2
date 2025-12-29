
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Nexus Pro Wireless Headphones',
    description: 'High-fidelity audio with active noise cancellation and 40-hour battery life.',
    price: 299.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    stock: 25,
    rating: 4.8
  },
  {
    id: 'p2',
    name: 'Minimalist Leather Watch',
    description: 'Timeless design with premium Italian leather strap and Swiss movement.',
    price: 189.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    stock: 12,
    rating: 4.5
  },
  {
    id: 'p3',
    name: 'TechFlow Smart Backpack',
    description: 'Water-resistant fabric with integrated USB charging port and anti-theft design.',
    price: 85.50,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb94c6a62?w=800&q=80',
    stock: 50,
    rating: 4.7
  },
  {
    id: 'p4',
    name: 'AeroMax Ergonomic Chair',
    description: 'Advanced lumbar support and breathable mesh for ultimate workplace comfort.',
    price: 450.00,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80',
    stock: 8,
    rating: 4.9
  },
  {
    id: 'p5',
    name: 'Zenith Yoga Mat',
    description: 'Eco-friendly non-slip material with extra cushioning for joints.',
    price: 45.00,
    category: 'Fitness',
    image: 'https://images.unsplash.com/photo-1592133322435-21ae902f1f0e?w=800&q=80',
    stock: 100,
    rating: 4.6
  },
  {
    id: 'p6',
    name: 'GlowSmart LED Bulb Pack',
    description: 'WiFi-enabled RGB smart bulbs with voice control compatibility.',
    price: 35.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1565814329452-e1dee7185ee8?w=800&q=80',
    stock: 30,
    rating: 4.3
  },
  {
    id: 'p7',
    name: 'CarbonFiber Road Bike',
    description: 'Ultra-lightweight frame designed for speed and long-distance endurance.',
    price: 1200.00,
    category: 'Fitness',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&q=80',
    stock: 3,
    rating: 5.0
  },
  {
    id: 'p8',
    name: 'PureDrip Coffee Maker',
    description: 'Programmable drip coffee machine with integrated burr grinder.',
    price: 159.00,
    category: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1544145945-f904253d0c71?w=800&q=80',
    stock: 15,
    rating: 4.4
  }
];

export const MOCK_ADMIN: any = {
  id: 'u1',
  name: 'Nexus Admin',
  email: 'admin@nexusstore.com',
  role: 'admin'
};
