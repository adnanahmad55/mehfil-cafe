import React from 'react';
import { menuItems } from '../data/menu';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';

export default function FeaturedMenu() {
  const { addToCart } = useCart();
  const featured = menuItems.filter(item => item.popular).slice(0, 6);

  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <section className="py-20 bg-cafe-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-cafe-dark mb-4">Our Favorites</h2>
          <div className="w-24 h-1 bg-cafe-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                  {item.vegetarian ? (
                    <span className="flex items-center text-green-600">
                      <span className="w-3 h-3 border-2 border-green-600 rounded-sm flex items-center justify-center mr-1">
                        <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                      </span>
                      Veg
                    </span>
                  ) : (
                    <span className="flex items-center text-red-600">
                      <span className="w-3 h-3 border-2 border-red-600 rounded-sm flex items-center justify-center mr-1">
                        <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                      </span>
                      Non-Veg
                    </span>
                  )}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-cafe-dark">{item.name}</h3>
                  <span className="text-lg font-bold text-cafe-gold">₹{item.price}</span>
                </div>
                <p className="text-gray-500 mb-6 h-12 overflow-hidden">{item.description}</p>
                
                <button 
                  onClick={() => handleAddToCart(item)}
                  className="w-full py-3 bg-cafe-dark text-white rounded-xl flex items-center justify-center gap-2 hover:bg-cafe-brown transition-colors font-medium"
                >
                  <Plus size={18} /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/menu"
            className="inline-flex items-center justify-center px-8 py-4 border border-cafe-dark text-cafe-dark font-bold rounded-full hover:bg-cafe-dark hover:text-white transition-colors"
          >
            View Full Menu →
          </Link>
        </div>

      </div>
    </section>
  );
}
