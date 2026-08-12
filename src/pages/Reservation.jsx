import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, CalendarCheck } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Reservation() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    specialRequest: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = [
    '12:00 PM', '1:00 PM', '2:00 PM', 
    '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast.success('Table reserved successfully!');
  };

  if (isSubmitted) {
    return (
      <div className="pt-28 pb-20 bg-cafe-light min-h-screen flex items-center justify-center">
        <div className="max-w-xl w-full px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 text-center">
            <div className="w-20 h-20 bg-cafe-gold/20 rounded-full flex items-center justify-center mx-auto mb-6 text-cafe-gold">
              <CalendarCheck size={40} />
            </div>
            
            <h1 className="text-3xl font-serif font-bold text-cafe-dark mb-2">Table Reserved Successfully 🎉</h1>
            <p className="text-gray-500 mb-8">We look forward to hosting you at Mehfil Cafe.</p>
            
            <div className="bg-gray-50 rounded-2xl p-6 text-left mb-8 space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <span className="text-gray-500">Reservation ID</span>
                <span className="font-bold text-cafe-dark">#MC{Math.floor(1000 + Math.random() * 9000)}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <span className="text-gray-500">Date</span>
                <span className="font-bold text-cafe-dark">{formData.date || 'Today'}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                <span className="text-gray-500">Time</span>
                <span className="font-bold text-cafe-dark">{formData.time}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Guests</span>
                <span className="font-bold text-cafe-dark">{formData.guests} People</span>
              </div>
            </div>

            <button 
              onClick={() => toast('Added to calendar', { icon: '📅' })}
              className="w-full py-4 bg-cafe-dark text-cafe-gold rounded-xl font-bold text-lg hover:bg-gray-900 transition-colors shadow-md"
            >
              Add to Calendar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 bg-cafe-light min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-cafe-dark mb-4">Reserve Your Table</h1>
          <div className="w-24 h-1 bg-cafe-gold mx-auto rounded-full mb-8"></div>
          <p className="text-gray-600">Join us for great food and memorable conversations. Secure your spot today.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cafe-gold focus:border-transparent" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cafe-gold focus:border-transparent" placeholder="+91 9876543210" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cafe-gold focus:border-transparent" placeholder="john@example.com" />
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Calendar size={18} /> Date *
                </label>
                <input required type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cafe-gold focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Clock size={18} /> Time *
                </label>
                <select required name="time" value={formData.time} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cafe-gold focus:border-transparent bg-white">
                  <option value="" disabled>Select a time slot</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
                <Users size={18} /> Number of Guests *
              </label>
              <div className="flex flex-wrap gap-3">
                {['1', '2', '3', '4', '5', '6+'].map(num => (
                  <label key={num} className={`flex-1 min-w-[60px] flex justify-center items-center py-3 rounded-xl border-2 cursor-pointer transition-colors ${formData.guests === num ? 'border-cafe-gold bg-cafe-gold/10 text-cafe-dark font-bold' : 'border-gray-200 text-gray-500 hover:border-cafe-gold/50'}`}>
                    <input type="radio" name="guests" value={num} checked={formData.guests === num} onChange={handleInputChange} className="hidden" />
                    {num}
                  </label>
                ))}
              </div>
            </div>

            {/* Special Request */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Special Request (Optional)</label>
              <textarea name="specialRequest" value={formData.specialRequest} onChange={handleInputChange} rows="3" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cafe-gold focus:border-transparent" placeholder="Celebrating a birthday? Need a quiet corner?"></textarea>
            </div>

            <button type="submit" className="w-full py-4 bg-cafe-dark text-cafe-gold rounded-xl font-bold text-lg hover:bg-gray-900 transition-colors shadow-lg">
              Confirm Reservation
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}
