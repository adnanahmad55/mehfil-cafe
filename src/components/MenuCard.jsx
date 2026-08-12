import React from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function MenuCard({ item }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-gray-100 hover:border-cafe-gold/30">
      <div className="relative h-56 overflow-hidden">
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
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-cafe-dark">{item.name}</h3>
          <span className="text-lg font-bold text-cafe-gold ml-4">₹{item.price}</span>
        </div>
        <p className="text-gray-500 mb-6 flex-grow">{item.description}</p>
        
        <button 
          onClick={handleAddToCart}
          className="w-full py-3 bg-cafe-light text-cafe-dark border border-cafe-brown rounded-xl flex items-center justify-center gap-2 hover:bg-cafe-dark hover:text-white transition-colors font-medium mt-auto group-hover:bg-cafe-dark group-hover:text-white"
        >
          <Plus size={18} /> Add to Cart
        </button>
      </div>
    </div>
  );
}
