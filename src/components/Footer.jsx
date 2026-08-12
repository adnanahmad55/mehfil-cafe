import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, Phone, Mail, Clock, Camera, ThumbsUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cafe-dark text-cafe-light pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-cafe-gold mb-4 tracking-wider">MEHFIL CAFE</h3>
            <p className="text-gray-300 italic mb-6">"Good Food. Great Conversations."</p>
            <div className="flex space-x-4">
              <a href="https://instagram.com/__mehfilcafe_46" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-cafe-brown/50 flex items-center justify-center hover:bg-cafe-gold hover:text-cafe-dark transition-colors">
                <Camera size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-cafe-brown/50 flex items-center justify-center hover:bg-cafe-gold hover:text-cafe-dark transition-colors">
                <ThumbsUp size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-cafe-brown/50 flex items-center justify-center hover:bg-cafe-gold hover:text-cafe-dark transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 uppercase tracking-wider text-cafe-gold">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/menu" className="text-gray-300 hover:text-white transition-colors">Menu</Link></li>
              <li><Link to="/reservation" className="text-gray-300 hover:text-white transition-colors">Reservations</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 uppercase tracking-wider text-cafe-gold">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="mr-3 text-cafe-gold flex-shrink-0 mt-1" />
                <span className="text-gray-300">Near by Kanwatiya Circle, opposite Khandelwal College, Shastri Nagar , Jaipur</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-3 text-cafe-gold flex-shrink-0" />
                <span className="text-gray-300">+91 9116433044</span>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 text-sm ml-8">Owner: Parvez Khan</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-3 text-cafe-gold flex-shrink-0" />
                <span className="text-gray-300">parvejkhan23590@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-6 uppercase tracking-wider text-cafe-gold">Opening Hours</h4>
            <div className="flex items-start">
              <Clock size={20} className="mr-3 text-cafe-gold flex-shrink-0 mt-1" />
              <div>
                <p className="text-gray-300 font-medium mb-1">Monday - Sunday</p>
                <p className="text-gray-400">11:00 AM - 11:00 PM</p>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-cafe-brown pt-8 mt-8 text-center text-gray-400 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Mehfil Cafe. All rights reserved.</p>
          <p className="text-xs text-gray-500">
            Created by <span className="text-cafe-gold font-medium">AD Solutions</span> | Mob: +91 6375695366
          </p>
        </div>
      </div>
    </footer>
  );
}
