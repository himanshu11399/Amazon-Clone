export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images: string[];
  category: string;
  subcategory: string;
  rating: number;
  reviewCount: number;
  seller: string;
  stock: number;
  features: string[];
  isPrime: boolean;
  isBestSeller?: boolean;
  isAmazonChoice?: boolean;
  isDeal?: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  subcategories: string[];
}

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
    subcategories: ['Smartphones', 'Laptops', 'Tablets', 'Headphones', 'Cameras', 'Smart Home'],
  },
  {
    id: 'fashion',
    name: 'Fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
    subcategories: ['Men\'s Clothing', 'Women\'s Clothing', 'Shoes', 'Accessories', 'Watches', 'Jewelry'],
  },
  {
    id: 'home',
    name: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    subcategories: ['Furniture', 'Kitchen Appliances', 'Bedding', 'Decor', 'Storage', 'Lighting'],
  },
  {
    id: 'books',
    name: 'Books',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=300&fit=crop',
    subcategories: ['Fiction', 'Non-Fiction', 'Children\'s Books', 'Textbooks', 'Comics', 'Audiobooks'],
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    image: 'https://images.unsplash.com/photo-1461896836934- voices?w=400&h=300&fit=crop',
    subcategories: ['Exercise Equipment', 'Outdoor Gear', 'Team Sports', 'Cycling', 'Camping', 'Fishing'],
  },
  {
    id: 'beauty',
    name: 'Beauty & Personal Care',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop',
    subcategories: ['Skincare', 'Makeup', 'Hair Care', 'Fragrances', 'Men\'s Grooming', 'Tools'],
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Apple iPhone 15 Pro Max - 256GB - Natural Titanium',
    description: 'The most powerful iPhone ever with A17 Pro chip, titanium design, and advanced camera system with 5x optical zoom.',
    price: 1199.00,
    originalPrice: 1299.00,
    discount: 8,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&h=800&fit=crop',
    ],
    category: 'electronics',
    subcategory: 'Smartphones',
    rating: 4.8,
    reviewCount: 12453,
    seller: 'Apple Store',
    stock: 50,
    features: ['A17 Pro chip', '48MP Main camera', '5x optical zoom', 'Titanium design', 'USB-C'],
    isPrime: true,
    isBestSeller: true,
  },
  {
    id: '2',
    name: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    description: 'Industry-leading noise cancellation with two processors controlling 8 microphones for unprecedented noise canceling.',
    price: 348.00,
    originalPrice: 399.99,
    discount: 13,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop',
    ],
    category: 'electronics',
    subcategory: 'Headphones',
    rating: 4.7,
    reviewCount: 8234,
    seller: 'Sony Electronics',
    stock: 120,
    features: ['Industry-leading ANC', '30hr battery', 'Multipoint connection', 'Speak-to-chat', 'LDAC'],
    isPrime: true,
    isAmazonChoice: true,
  },
  {
    id: '3',
    name: 'MacBook Pro 14" M3 Pro - 18GB RAM - 512GB SSD - Space Black',
    description: 'The most advanced Mac laptop ever. With M3 Pro chip, stunning Liquid Retina XDR display, and up to 17 hours battery life.',
    price: 1999.00,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=800&fit=crop',
    ],
    category: 'electronics',
    subcategory: 'Laptops',
    rating: 4.9,
    reviewCount: 5621,
    seller: 'Apple Store',
    stock: 35,
    features: ['M3 Pro chip', '18GB unified memory', 'Liquid Retina XDR', '17hr battery', 'MagSafe 3'],
    isPrime: true,
    isBestSeller: true,
  },
  {
    id: '4',
    name: 'Dyson V15 Detect Absolute Cordless Vacuum',
    description: 'Reveals invisible dust with a laser, counts and sizes particles, and adapts suction power intelligently.',
    price: 649.00,
    originalPrice: 749.99,
    discount: 13,
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&h=800&fit=crop',
    ],
    category: 'home',
    subcategory: 'Kitchen Appliances',
    rating: 4.6,
    reviewCount: 3421,
    seller: 'Dyson Official',
    stock: 45,
    features: ['Laser dust detection', 'LCD screen', '60min runtime', 'HEPA filtration', 'Piezo sensor'],
    isPrime: true,
    isDeal: true,
  },
  {
    id: '5',
    name: 'Samsung 65" Class OLED 4K S95C Smart TV',
    description: 'Experience pure blacks and infinite contrast with Samsung\'s revolutionary OLED technology and Neural Quantum Processor.',
    price: 1797.99,
    originalPrice: 2599.99,
    discount: 31,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&h=800&fit=crop',
    ],
    category: 'electronics',
    subcategory: 'Smart Home',
    rating: 4.5,
    reviewCount: 2156,
    seller: 'Samsung Electronics',
    stock: 25,
    features: ['OLED display', 'Neural Quantum Processor', '144Hz refresh', 'Dolby Atmos', 'Gaming Hub'],
    isPrime: true,
    isDeal: true,
  },
  {
    id: '6',
    name: 'Nike Air Jordan 1 Retro High OG - Chicago Lost and Found',
    description: 'The iconic Air Jordan 1 returns in its legendary "Chicago" colorway with vintage-inspired details.',
    price: 180.00,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
    ],
    category: 'fashion',
    subcategory: 'Shoes',
    rating: 4.9,
    reviewCount: 18932,
    seller: 'Nike Official',
    stock: 15,
    features: ['Full-grain leather', 'Air-Sole unit', 'Rubber outsole', 'Vintage-inspired', 'Nike Air branding'],
    isPrime: true,
    isBestSeller: true,
  },
  {
    id: '7',
    name: 'Kindle Paperwhite (16 GB) – Signature Edition',
    description: 'The best Kindle for reading with auto-adjusting front light, wireless charging, and 10 weeks of battery life.',
    price: 189.99,
    originalPrice: 199.99,
    discount: 5,
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=800&fit=crop',
    ],
    category: 'electronics',
    subcategory: 'Tablets',
    rating: 4.7,
    reviewCount: 45231,
    seller: 'Amazon',
    stock: 200,
    features: ['6.8" display', '300 ppi', 'Wireless charging', 'Auto-adjusting light', 'IPX8 waterproof'],
    isPrime: true,
    isAmazonChoice: true,
  },
  {
    id: '8',
    name: 'Instant Pot Duo Plus 9-in-1 Electric Pressure Cooker',
    description: 'The improved Duo Plus with easy-to-read display, whisper-quiet steam release, and advanced safety features.',
    price: 89.95,
    originalPrice: 129.95,
    discount: 31,
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&h=800&fit=crop',
    ],
    category: 'home',
    subcategory: 'Kitchen Appliances',
    rating: 4.7,
    reviewCount: 87432,
    seller: 'Instant Brands',
    stock: 300,
    features: ['9-in-1 functions', '6 Qt capacity', 'Easy seal lid', 'App connectivity', '13 safety features'],
    isPrime: true,
    isDeal: true,
    isBestSeller: true,
  },
  {
    id: '9',
    name: 'Atomic Habits: An Easy & Proven Way to Build Good Habits',
    description: 'The #1 New York Times bestseller. James Clear reveals practical strategies for forming good habits and breaking bad ones.',
    price: 11.98,
    originalPrice: 27.00,
    discount: 56,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=800&fit=crop',
    ],
    category: 'books',
    subcategory: 'Non-Fiction',
    rating: 4.8,
    reviewCount: 124532,
    seller: 'Penguin Random House',
    stock: 1000,
    features: ['320 pages', 'Hardcover', '#1 Bestseller', 'Practical strategies', 'Real-life examples'],
    isPrime: true,
    isBestSeller: true,
  },
  {
    id: '10',
    name: 'Apple Watch Ultra 2 GPS + Cellular 49mm Titanium',
    description: 'The most rugged and capable Apple Watch. Built for endurance, exploration, and adventure.',
    price: 799.00,
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&h=800&fit=crop',
    ],
    category: 'electronics',
    subcategory: 'Smart Home',
    rating: 4.8,
    reviewCount: 6721,
    seller: 'Apple Store',
    stock: 40,
    features: ['S9 SiP chip', 'Precision GPS', '100m water resistant', '36hr battery', 'Action Button'],
    isPrime: true,
    isAmazonChoice: true,
  },
  {
    id: '11',
    name: 'LEGO Star Wars Millennium Falcon Ultimate Collector Series',
    description: 'The largest and most detailed LEGO Star Wars Millennium Falcon ever created with 7,541 pieces.',
    price: 849.99,
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&h=800&fit=crop',
    ],
    category: 'electronics',
    subcategory: 'Smart Home',
    rating: 4.9,
    reviewCount: 3245,
    seller: 'LEGO Store',
    stock: 10,
    features: ['7,541 pieces', '8 minifigures', 'Display stand', 'UCS plaque', '84cm long'],
    isPrime: true,
    isBestSeller: true,
  },
  {
    id: '12',
    name: 'La Mer Crème de la Mer Moisturizing Cream',
    description: 'The iconic moisturizer that started it all. Miracle Broth helps heal dryness, soften skin, and restore radiance.',
    price: 190.00,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=800&fit=crop',
    ],
    category: 'beauty',
    subcategory: 'Skincare',
    rating: 4.6,
    reviewCount: 8932,
    seller: 'La Mer Official',
    stock: 75,
    features: ['Miracle Broth', 'Intense moisture', 'All skin types', '30ml/1oz', 'Luxury formula'],
    isPrime: true,
    isAmazonChoice: true,
  },
];

export const dealsOfTheDay = products.filter(p => p.isDeal);
export const bestSellers = products.filter(p => p.isBestSeller);
export const amazonChoice = products.filter(p => p.isAmazonChoice);

export const getProductsByCategory = (categoryId: string) => 
  products.filter(p => p.category === categoryId);

export const getProductById = (id: string) => 
  products.find(p => p.id === id);

export const searchProducts = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(lowercaseQuery) ||
    p.description.toLowerCase().includes(lowercaseQuery) ||
    p.category.toLowerCase().includes(lowercaseQuery) ||
    p.subcategory.toLowerCase().includes(lowercaseQuery)
  );
};
