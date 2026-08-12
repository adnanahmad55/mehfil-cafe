import React from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Adnan",
      text: "Great ambience, delicious food and a perfect place to hang out with friends.",
      rating: 5
    },
    {
      id: 2,
      name: "Shahrukh",
      text: "The cold coffee and pasta were amazing. Definitely coming back!",
      rating: 5
    },
    {
      id: 3,
      name: "Pankaj",
      text: "Beautiful cafe with a really comfortable atmosphere.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-cafe-beige/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-cafe-dark mb-4">What Our Guests Say</h2>
          <div className="w-24 h-1 bg-cafe-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex text-cafe-gold mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-cafe-brown rounded-full flex items-center justify-center text-cafe-gold font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-cafe-dark">{review.name}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
