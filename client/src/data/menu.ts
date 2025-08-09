export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'appetizers' | 'mains' | 'desserts' | 'drinks';
  image: string;
  isPopular?: boolean;
  rating?: number;
  tags?: string[];
}

export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: '1',
    name: 'Khachapuri Adjarian',
    description: 'Traditional Georgian cheese-filled bread boat topped with butter and egg yolk',
    price: 18,
    category: 'appetizers',
    image: 'https://images.unsplash.com/photo-1555507036-ab794f575c5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    isPopular: true
  },
  {
    id: '2',
    name: 'Khinkali (5 pcs)',
    description: 'Traditional Georgian soup dumplings filled with spiced meat and aromatic herbs',
    price: 15,
    category: 'appetizers',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    rating: 4.9
  },
  {
    id: '3',
    name: 'Lobio',
    description: 'Traditional Georgian bean stew with herbs and spices, served with cornbread',
    price: 12,
    category: 'appetizers',
    image: 'https://images.unsplash.com/photo-1547573854-74d2a71d0826?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  
  // Main Courses
  {
    id: '4',
    name: 'Mtsvadi',
    description: 'Traditional Georgian grilled meat skewers marinated in wine and spices',
    price: 25,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['grilled']
  },
  {
    id: '5',
    name: 'Satsivi',
    description: 'Cold chicken in creamy walnut sauce with garlic and Georgian spices',
    price: 20,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1532636875304-0c89119d9b4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['cold dish']
  },
  {
    id: '6',
    name: 'Chakapuli',
    description: 'Traditional Georgian stew with lamb, fresh herbs, and white wine',
    price: 22,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['herbal']
  },
  {
    id: '7',
    name: 'Ojakhuri',
    description: 'Georgian fried potatoes with meat, onions, and traditional spices',
    price: 18,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  
  // Desserts
  {
    id: '8',
    name: 'Honey Cake',
    description: 'Traditional Georgian layered cake with honey, cream, and toasted walnuts',
    price: 12,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['sweet']
  },
  {
    id: '9',
    name: 'Churchkhela',
    description: 'Traditional Georgian candle-shaped candy made with grape juice and nuts',
    price: 8,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['traditional']
  },
  
  // Beverages
  {
    id: '10',
    name: 'Georgian Wine',
    description: 'Premium Georgian wine from traditional vineyards, red or white',
    price: 8,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['premium']
  },
  {
    id: '11',
    name: 'Chacha',
    description: 'Traditional Georgian grape brandy, distilled with care',
    price: 6,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['strong']
  },
  {
    id: '12',
    name: 'Lemonade',
    description: 'Traditional Georgian sparkling lemonade with herbs',
    price: 4,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['refreshing']
  }
];

export const menuCategories = [
  { id: 'all', name: 'All Categories' },
  { id: 'appetizers', name: 'Appetizers' },
  { id: 'mains', name: 'Main Courses' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'drinks', name: 'Beverages' }
];
