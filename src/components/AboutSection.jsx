import React from 'react';
import { Coffee, UtensilsCrossed, Heart } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=80&w=1200" 
                alt="Cafe Interior" 
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-cafe-gold rounded-full -z-10 blur-2xl opacity-50"></div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-cafe-dark mb-6">
              Where Every Gathering Becomes a Mehfil
            </h2>
            <div className="w-20 h-1 bg-cafe-gold mb-8"></div>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed text-balance">
              Mehfil Cafe is a cozy destination for good food, refreshing drinks, meaningful conversations, and memorable moments. Whether you're catching up with friends, enjoying a casual meal, or simply relaxing with a cup of coffee, Mehfil Cafe is your place to unwind.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mr-4">
                  <Coffee size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-cafe-dark">Freshly Prepared</h4>
                  <p className="text-gray-500">Every cup of coffee and meal is made to order with the freshest ingredients.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-4">
                  <UtensilsCrossed size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-cafe-dark">Quality Food</h4>
                  <p className="text-gray-500">We source premium ingredients to ensure every bite is delicious.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 mr-4">
                  <Heart size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-cafe-dark">Made for Moments</h4>
                  <p className="text-gray-500">Designed to be your comfortable space for creating lasting memories.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
