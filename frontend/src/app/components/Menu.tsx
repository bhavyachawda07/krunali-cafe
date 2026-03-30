import { useState } from 'react';
import '../styles/Menu.css';

interface MenuItem {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Signature Latte',
    price: '₹440',
    image: 'https://images.unsplash.com/photo-1698626533257-19bfd2e77b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXR0ZSUyMGNvZmZlZSUyMGN1cCUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzQ4Nzc1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Coffee'
  },
  {
    id: 2,
    name: 'Organic Espresso',
    price: '₹320',
    image: 'https://images.unsplash.com/photo-1563902483976-838df753f4c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3ByZXNzbyUyMGNvZmZlZSUyMG1hY2hpbmUlMjBjYWZlfGVufDF8fHx8MTc3NDg3NzUxOXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Coffee'
  },
  {
    id: 3,
    name: 'Matcha Latte',
    price: '₹480',
    image: 'https://images.unsplash.com/photo-1638978127697-e4d55e88a6e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBsYXR0ZSUyMGdyZWVuJTIwdGVhfGVufDF8fHx8MTc3NDc5ODkwMnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Coffee'
  },
  {
    id: 4,
    name: 'Avocado Toast',
    price: '₹680',
    image: 'https://images.unsplash.com/photo-1701292316848-e58ed6815b9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwdG9hc3QlMjBoZWFsdGh5JTIwY2FmZXxlbnwxfHx8fDE3NzQ4Nzc1MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Snacks'
  },
  {
    id: 5,
    name: 'Fresh Croissant',
    price: '₹360',
    image: 'https://images.unsplash.com/photo-1618667060775-1fe102237f94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9pc3NhbnQlMjBicmVha2Zhc3QlMjBwYXN0cnl8ZW58MXx8fHwxNzc0ODc3NTIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Snacks'
  },
  {
    id: 6,
    name: 'Organic Pastries',
    price: '₹400',
    image: 'https://images.unsplash.com/photo-1548693563-25dc13e7b2c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwZGVzc2VydCUyMHBhc3RyeXxlbnwxfHx8fDE3NzQ4NDg1OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Snacks'
  },
  {
    id: 7,
    name: 'Chocolate Cake',
    price: '₹560',
    image: 'https://images.unsplash.com/photo-1700448293876-07dca826c161?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwc2xpY2V8ZW58MXx8fHwxNzc0ODM0ODQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Desserts'
  },
  {
    id: 8,
    name: 'Artisan Pastries',
    price: '₹520',
    image: 'https://images.unsplash.com/photo-1692299107872-1802aa477b7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwY29mZmVlJTIwYnJld2luZ3xlbnwxfHx8fDE3NzQ4Nzc1MTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Desserts'
  }
];

import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

export function Menu() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };
  const categories = ['All', 'Coffee', 'Snacks', 'Desserts'];

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section className="menu section" id="menu">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Our Menu</h2>
          <p>Crafted with love, served with nature</p>
        </div>

        <div className="menu-filters animate-on-scroll">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="menu-item card animate-on-scroll">
              <div className="menu-item-image">
                <img src={item.image} alt={item.name} />
                <div className="menu-item-overlay">
                  <span className="category-badge">{item.category}</span>
                </div>
              </div>
              <div className="menu-item-content">
                <h4>{item.name}</h4>
                <p className="price">{item.price}</p>
                                <button 
                  className="btn btn-primary"
                  onClick={() => handleAddToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}