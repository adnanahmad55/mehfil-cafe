import React from 'react';
import { Utensils, CalendarDays, BookOpen, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function QuickActions() {
  const actions = [
    {
      title: 'Order Food',
      description: 'Fresh food delivered to your table.',
      icon: Utensils,
      link: '/menu',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'Book a Table',
      description: 'Reserve your perfect spot.',
      icon: CalendarDays,
      link: '/reservation',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Explore Menu',
      description: 'Discover our food & drinks.',
      icon: BookOpen,
      link: '/menu',
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Find Us',
      description: 'Get directions to Mehfil Cafe.',
      icon: MapPin,
      link: '#location',
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  return (
    <section className="py-16 bg-cafe-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.link}
                className="group flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-cafe-gold/30 -mt-20 relative z-20"
              >
                <div className={`w-16 h-16 rounded-2xl ${action.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-cafe-dark mb-2">{action.title}</h3>
                <p className="text-gray-500">{action.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
