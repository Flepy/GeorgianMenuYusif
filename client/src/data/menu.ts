export interface MenuItem {
  id: string;
  nameKey: string;
  descriptionKey: string;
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
    nameKey: 'menuItems.khachapuriAdjarian.name',
    descriptionKey: 'menuItems.khachapuriAdjarian.description',
    price: 18,
    category: 'appetizers',
    image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    isPopular: true
  },
  {
    id: '2',
    nameKey: 'menuItems.khinkali.name',
    descriptionKey: 'menuItems.khinkali.description',
    price: 15,
    category: 'appetizers',
    image: 'https://images.unsplash.com/photo-1554978991-33ef7f31d658?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    rating: 4.9
  },
  {
    id: '3',
    nameKey: 'menuItems.lobio.name',
    descriptionKey: 'menuItems.lobio.description',
    price: 12,
    category: 'appetizers',
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  
  // Main Courses
  {
    id: '4',
    nameKey: 'menuItems.mtsvadi.name',
    descriptionKey: 'menuItems.mtsvadi.description',
    price: 25,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['grilled']
  },
  {
    id: '5',
    nameKey: 'menuItems.satsivi.name',
    descriptionKey: 'menuItems.satsivi.description',
    price: 20,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1598514983318-2f64c82af5d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['cold dish']
  },
  {
    id: '6',
    nameKey: 'menuItems.chakapuli.name',
    descriptionKey: 'menuItems.chakapuli.description',
    price: 22,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['herbal']
  },
  {
    id: '7',
    nameKey: 'menuItems.ojakhuri.name',
    descriptionKey: 'menuItems.ojakhuri.description',
    price: 18,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
  },
  
  // Desserts
  {
    id: '8',
    nameKey: 'menuItems.honeyCake.name',
    descriptionKey: 'menuItems.honeyCake.description',
    price: 12,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['sweet']
  },
  {
    id: '9',
    nameKey: 'menuItems.churchkhela.name',
    descriptionKey: 'menuItems.churchkhela.description',
    price: 8,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1574264044466-c4047086ac8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['traditional']
  },
  
  // Beverages
  {
    id: '10',
    nameKey: 'menuItems.georgianWine.name',
    descriptionKey: 'menuItems.georgianWine.description',
    price: 8,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['premium']
  },
  {
    id: '11',
    nameKey: 'menuItems.chacha.name',
    descriptionKey: 'menuItems.chacha.description',
    price: 6,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['strong']
  },
  {
    id: '12',
    nameKey: 'menuItems.lemonade.name',
    descriptionKey: 'menuItems.lemonade.description',
    price: 4,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
    tags: ['refreshing']
  }
];

export const menuCategories = [
  { id: 'all', nameKey: 'allCategories' },
  { id: 'appetizers', nameKey: 'appetizers' },
  { id: 'mains', nameKey: 'mainCourses' },
  { id: 'desserts', nameKey: 'desserts' },
  { id: 'drinks', nameKey: 'beverages' }
];
