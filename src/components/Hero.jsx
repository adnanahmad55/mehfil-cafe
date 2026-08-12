import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2000")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cafe-dark/70 via-cafe-dark/50 to-cafe-dark/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-4 tracking-wider">
            MEHFIL CAFE
          </h1>
          <p className="text-xl md:text-2xl text-cafe-gold italic mb-8 font-serif">
            Good Food. Great Conversations.
          </p>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto text-balance">
            A cozy place to gather, unwind, and enjoy delicious food, refreshing drinks, and memorable moments.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/menu"
              className="w-full sm:w-auto px-8 py-4 bg-cafe-gold text-cafe-dark rounded-full font-bold uppercase tracking-wide hover:bg-yellow-500 transition-colors shadow-lg shadow-cafe-gold/20"
            >
              View Menu
            </Link>
            <Link 
              to="/reservation"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-cafe-gold text-cafe-gold rounded-full font-bold uppercase tracking-wide hover:bg-cafe-gold hover:text-cafe-dark transition-all"
            >
              Book a Table
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </div>
  );
}
