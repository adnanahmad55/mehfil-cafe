import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CreditCard, Banknote, Smartphone } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { cartItems, total, subtotal, taxes, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    orderType: 'Dine In',
    tableNumber: '',
    specialInstructions: '',
    paymentMethod: 'UPI'
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (cartItems.length === 0) {
      navigate('/menu');
      toast.error('Your cart is empty');
    }
  }, [cartItems, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order placement
    const orderId = 'MEH' + Math.floor(1000 + Math.random() * 9000);
    clearCart();
    toast.success('Order placed successfully!');
    navigate(`/tracking/${orderId}`);
  };

  if (cartItems.length === 0) return null;

  return (
    <div className="pt-28 pb-20 bg-cafe-light min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-cafe-dark">Checkout</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Form Section */}
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              
              {/* Customer Info */}
              <h2 className="text-xl font-bold text-cafe-dark mb-6 border-b border-gray-100 pb-2">Customer Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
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

              {/* Order Type */}
              <h2 className="text-xl font-bold text-cafe-dark mb-6 border-b border-gray-100 pb-2">Order Details</h2>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-4">Order Type *</label>
                <div className="flex gap-4">
                  <label className={`flex-1 flex justify-center items-center py-4 rounded-xl border-2 cursor-pointer transition-colors ${formData.orderType === 'Dine In' ? 'border-cafe-gold bg-cafe-gold/10 text-cafe-dark font-bold' : 'border-gray-200 text-gray-500 hover:border-cafe-gold/50'}`}>
                    <input type="radio" name="orderType" value="Dine In" checked={formData.orderType === 'Dine In'} onChange={handleInputChange} className="hidden" />
                    Dine In
                  </label>
                  <label className={`flex-1 flex justify-center items-center py-4 rounded-xl border-2 cursor-pointer transition-colors ${formData.orderType === 'Takeaway' ? 'border-cafe-gold bg-cafe-gold/10 text-cafe-dark font-bold' : 'border-gray-200 text-gray-500 hover:border-cafe-gold/50'}`}>
                    <input type="radio" name="orderType" value="Takeaway" checked={formData.orderType === 'Takeaway'} onChange={handleInputChange} className="hidden" />
                    Takeaway
                  </label>
                </div>
              </div>

              {formData.orderType === 'Dine In' && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Table Number *</label>
                  <input required type="text" name="tableNumber" value={formData.tableNumber} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cafe-gold focus:border-transparent" placeholder="e.g. 12" />
                </div>
              )}

              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">Special Instructions</label>
                <textarea name="specialInstructions" value={formData.specialInstructions} onChange={handleInputChange} rows="3" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-cafe-gold focus:border-transparent" placeholder="e.g. Less spicy, no onions..."></textarea>
              </div>

              {/* Payment Method */}
              <h2 className="text-xl font-bold text-cafe-dark mb-6 border-b border-gray-100 pb-2">Payment Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <label className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-colors ${formData.paymentMethod === 'UPI' ? 'border-cafe-gold bg-cafe-gold/10 text-cafe-dark' : 'border-gray-200 text-gray-500 hover:border-cafe-gold/50'}`}>
                  <input type="radio" name="paymentMethod" value="UPI" checked={formData.paymentMethod === 'UPI'} onChange={handleInputChange} className="hidden" />
                  <Smartphone size={24} className="mb-2" />
                  <span className="font-medium">UPI</span>
                </label>
                <label className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-colors ${formData.paymentMethod === 'Card' ? 'border-cafe-gold bg-cafe-gold/10 text-cafe-dark' : 'border-gray-200 text-gray-500 hover:border-cafe-gold/50'}`}>
                  <input type="radio" name="paymentMethod" value="Card" checked={formData.paymentMethod === 'Card'} onChange={handleInputChange} className="hidden" />
                  <CreditCard size={24} className="mb-2" />
                  <span className="font-medium">Card</span>
                </label>
                <label className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-colors ${formData.paymentMethod === 'Cash' ? 'border-cafe-gold bg-cafe-gold/10 text-cafe-dark' : 'border-gray-200 text-gray-500 hover:border-cafe-gold/50'}`}>
                  <input type="radio" name="paymentMethod" value="Cash" checked={formData.paymentMethod === 'Cash'} onChange={handleInputChange} className="hidden" />
                  <Banknote size={24} className="mb-2" />
                  <span className="font-medium">Cash</span>
                </label>
              </div>

              <button type="submit" className="w-full py-4 bg-cafe-dark text-cafe-gold rounded-xl font-bold text-lg hover:bg-gray-900 transition-colors shadow-lg">
                Place Order (₹{total.toFixed(2)})
              </button>

            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-28">
              <h2 className="text-xl font-bold text-cafe-dark mb-6 border-b border-gray-100 pb-2">Order Summary</h2>
              
              <ul className="space-y-4 mb-6">
                {cartItems.map(item => (
                  <li key={item.id} className="flex justify-between">
                    <div>
                      <span className="font-medium text-cafe-dark">{item.name}</span>
                      <span className="text-gray-500 text-sm ml-2">x{item.quantity}</span>
                    </div>
                    <span className="text-cafe-dark">₹{item.price * item.quantity}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Taxes (5%)</span>
                  <span>₹{taxes.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-cafe-dark pt-2 mt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
