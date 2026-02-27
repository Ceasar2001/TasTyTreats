import { MenuItem, GalleryImage } from '../types/menu';

export const menuItems: MenuItem[] = [
  // Burgers
  {
    id: 'buy-1-take-1-burger',
    name: 'Buy 1 Take 1 Burger',
    description: 'Double the satisfaction! Two juicy, flame-grilled burgers perfect for sharing or keeping all to yourself in Butuan City',
    price: '₱85',
    image: 'https://images.unsplash.com/photo-1734763607616-27a1c15d7c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBzdHJlZXQlMjBmb29kfGVufDF8fHx8MTc3MjE5NTc1OHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Burgers',
    alt: 'Buy 1 Take 1 Burger - Affordable burgers at Tas Ty Treats Butuan City'
  },
  {
    id: 'black-pepper-burger',
    name: 'Black Pepper Burger',
    description: 'Spicy kick with premium black pepper seasoning, crispy lettuce, and special sauce on a toasted bun',
    price: '₱75',
    image: 'https://images.unsplash.com/photo-1734763607616-27a1c15d7c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBzdHJlZXQlMjBmb29kfGVufDF8fHx8MTc3MjE5NTc1OHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Burgers',
    alt: 'Black Pepper Burger - Spicy burger at Tas Ty Treats Butuan City'
  },
  
  // Pasta
  {
    id: 'creamy-buldak-carbonara',
    name: 'Creamy Buldak Carbonara',
    description: 'Fusion Korean-Italian pasta with creamy sauce and spicy buldak flavor, topped with parmesan cheese',
    price: '₱95',
    image: 'https://images.unsplash.com/photo-1588013273468-315fd88ea34c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGZvb2R8ZW58MXx8fHwxNzcyMTc4MTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Pasta',
    alt: 'Creamy Buldak Carbonara - Spicy pasta at Tas Ty Treats Butuan City'
  },
  {
    id: 'creamy-buldak-cheese',
    name: 'Creamy Buldak Cheese',
    description: 'Extra cheesy Korean-inspired pasta with spicy buldak sauce, perfect for cheese lovers',
    price: '₱100',
    image: 'https://images.unsplash.com/photo-1588013273468-315fd88ea34c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGZvb2R8ZW58MXx8fHwxNzcyMTc4MTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Pasta',
    alt: 'Creamy Buldak Cheese Pasta - Cheesy pasta at Tas Ty Treats Butuan City'
  },
  
  // Snacks
  {
    id: 'fries',
    name: 'Fries',
    description: 'Golden crispy french fries, perfectly salted and served hot - the ultimate comfort snack',
    price: '₱45',
    image: 'https://images.unsplash.com/photo-1734774797087-b6435057a15e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllcyUyMHNuYWNrfGVufDF8fHx8MTc3MjA5ODAwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Snacks',
    alt: 'Crispy French Fries - Affordable snacks at Tas Ty Treats Butuan City'
  },
  {
    id: 'fish-ball',
    name: 'Fish Ball',
    description: 'Classic Filipino street food favorite, served with special sweet and spicy sauce',
    price: '₱30',
    image: 'https://images.unsplash.com/photo-1589345669524-c60bbb726118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZpc2hiYWxsfGVufDF8fHx8MTc3MjE5NTc2NHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Snacks',
    alt: 'Fish Ball - Filipino street food at Tas Ty Treats Butuan City'
  },
  {
    id: 'tempura',
    name: 'Tempura',
    description: 'Light and crispy Japanese-style fried seafood and vegetables with dipping sauce',
    price: '₱40',
    image: 'https://images.unsplash.com/photo-1711010344957-9d3e70e3cdad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW1wdXJhJTIwamFwYW5lc2UlMjBmcmllZHxlbnwxfHx8fDE3NzIxOTU3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Snacks',
    alt: 'Tempura - Crispy fried snacks at Tas Ty Treats Butuan City'
  },
  {
    id: 'siomai',
    name: 'Siomai',
    description: 'Steamed Filipino-style dumplings filled with savory pork and shrimp mixture',
    price: '₱35',
    image: 'https://images.unsplash.com/photo-1589345669524-c60bbb726118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZpc2hiYWxsfGVufDF8fHx8MTc3MjE5NTc2NHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Snacks',
    alt: 'Siomai - Filipino dumplings at Tas Ty Treats Butuan City'
  },
  
  // Drinks
  {
    id: 'nutella-milktea',
    name: 'Nutella Milktea',
    description: 'Rich and creamy Nutella-flavored milk tea with chewy tapioca pearls, a chocolate lover\'s dream',
    price: '₱65',
    image: 'https://images.unsplash.com/photo-1529474944862-bf4949bd2f1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrJTIwdGVhJTIwYnViYmxlJTIwdGVhfGVufDF8fHx8MTc3MjE5NTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Drinks',
    alt: 'Nutella Milktea - Affordable milktea in Butuan City at Tas Ty Treats'
  },
  {
    id: 'milktea',
    name: 'Milktea',
    description: 'Classic milk tea with various flavors available, perfectly sweetened with pearls',
    price: '₱50',
    image: 'https://images.unsplash.com/photo-1529474944862-bf4949bd2f1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrJTIwdGVhJTIwYnViYmxlJTIwdGVhfGVufDF8fHx8MTc3MjE5NTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Drinks',
    alt: 'Classic Milktea - Affordable milktea in Butuan City at Tas Ty Treats'
  },
  {
    id: 'fruit-soda',
    name: 'Fruit Soda',
    description: 'Refreshing fizzy fruit soda in multiple tropical flavors, perfect for hot days',
    price: '₱45',
    image: 'https://images.unsplash.com/photo-1628200479596-1a08e52b5fac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2RhJTIwZmxvYXQlMjBkcmlua3xlbnwxfHx8fDE3NzIxOTU3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Drinks',
    alt: 'Fruit Soda - Refreshing drinks at Tas Ty Treats Butuan City'
  },
  {
    id: 'fruit-milk',
    name: 'Fruit Milk',
    description: 'Creamy fruit-flavored milk drink, sweet and satisfying',
    price: '₱55',
    image: 'https://images.unsplash.com/photo-1628200479596-1a08e52b5fac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2RhJTIwZmxvYXQlMjBkcmlua3xlbnwxfHx8fDE3NzIxOTU3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Drinks',
    alt: 'Fruit Milk - Creamy drinks at Tas Ty Treats Butuan City'
  },
  {
    id: 'iced-coffee',
    name: 'Iced Coffee',
    description: 'Bold and smooth cold brew coffee, perfect energy boost for late night cravings',
    price: '₱60',
    image: 'https://images.unsplash.com/photo-1684439670717-b1147a7e7534?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VkJTIwY29mZmVlJTIwZHJpbmt8ZW58MXx8fHwxNzcyMTYzNDcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Drinks',
    alt: 'Iced Coffee - Late night coffee at Tas Ty Treats Butuan City'
  },
  {
    id: 'coke-float',
    name: 'Coke Float',
    description: 'Classic Coca-Cola with vanilla ice cream, the perfect sweet and fizzy treat',
    price: '₱55',
    image: 'https://images.unsplash.com/photo-1628200479596-1a08e52b5fac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2RhJTIwZmxvYXQlMjBkcmlua3xlbnwxfHx8fDE3NzIxOTU3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Drinks',
    alt: 'Coke Float - Ice cream float at Tas Ty Treats Butuan City'
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: 'gallery-1',
    url: 'https://images.unsplash.com/photo-1704095536589-845a3d9472bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBmb29kJTIwbmlnaHQlMjBtYXJrZXR8ZW58MXx8fHwxNzcyMTk1NzYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Late night food scene at Tas Ty Treats Butuan City'
  },
  {
    id: 'gallery-2',
    url: 'https://images.unsplash.com/photo-1764072970460-18e1413c9c8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHN0cmVldCUyMGZvb2QlMjBzdGFsbHxlbnwxfHx8fDE3NzIxOTU3NjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Asian street food stall atmosphere at Tas Ty Treats Butuan City'
  },
  {
    id: 'gallery-3',
    url: 'https://images.unsplash.com/photo-1571157577110-493b325fdd3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBmb29kJTIwcGxhdHRlcnxlbnwxfHx8fDE3NzIxMjgwNzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Delicious food platter available at Tas Ty Treats Butuan City'
  },
  {
    id: 'gallery-4',
    url: 'https://images.unsplash.com/photo-1734763607616-27a1c15d7c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBzdHJlZXQlMjBmb29kfGVufDF8fHx8MTc3MjE5NTc1OHww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Buy 1 Take 1 Burger special at Tas Ty Treats Butuan City'
  },
  {
    id: 'gallery-5',
    url: 'https://images.unsplash.com/photo-1529474944862-bf4949bd2f1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrJTIwdGVhJTIwYnViYmxlJTIwdGVhfGVufDF8fHx8MTc3MjE5NTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Affordable milktea in Butuan City at Tas Ty Treats'
  },
  {
    id: 'gallery-6',
    url: 'https://images.unsplash.com/photo-1588013273468-315fd88ea34c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNhcmJvbmFyYSUyMGZvb2R8ZW58MXx8fHwxNzcyMTc4MTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Creamy Buldak Carbonara pasta at Tas Ty Treats Butuan City'
  },
];
