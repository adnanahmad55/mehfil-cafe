import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Clock, ChefHat, PackageCheck } from 'lucide-react';

export default function OrderTracking() {
  const { orderId } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const steps = [
    { id: 1, title: 'Order Received', icon: CheckCircle2, status: 'completed' },
    { id: 2, title: 'Order Confirmed', icon: CheckCircle2, status: 'completed' },
    { id: 3, title: 'Preparing', icon: ChefHat, status: 'current' },
    { id: 4, title: 'Ready', icon: PackageCheck, status: 'pending' }
  ];

  return (
    <div className="pt-28 pb-20 bg-cafe-light min-h-screen flex items-center justify-center">
      <div className="max-w-xl w-full px-4 sm:px-6">
        
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 text-center relative overflow-hidden">
          {/* Confetti effect background element */}
          <div className="absolute top-0 left-0 w-full h-2 bg-cafe-gold"></div>
          
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
            <CheckCircle2 size={40} />
          </div>
          
          <h1 className="text-3xl font-serif font-bold text-cafe-dark mb-2">Order Confirmed! 🎉</h1>
          <p className="text-gray-500 mb-8">Thank you for your order. We are preparing it right now.</p>
          
          <div className="bg-gray-50 rounded-2xl p-6 mb-8">
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
              <span className="text-gray-500">Order Number</span>
              <span className="font-bold text-cafe-dark text-lg">#{orderId}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500">Estimated Time</span>
              <span className="font-bold text-cafe-gold text-lg flex items-center gap-2">
                <Clock size={20} />
                20 - 25 mins
              </span>
            </div>
          </div>

          {/* Timeline */}
          <div className="text-left mb-8 px-4">
            <div className="relative">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === steps.length - 1;
                
                return (
                  <div key={step.id} className="flex items-start mb-8 relative">
                    {!isLast && (
                      <div className={`absolute left-5 top-10 bottom-[-30px] w-0.5 ${step.status === 'completed' ? 'bg-cafe-gold' : 'bg-gray-200'}`}></div>
                    )}
                    
                    <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      step.status === 'completed' ? 'bg-cafe-gold text-white' : 
                      step.status === 'current' ? 'bg-cafe-dark text-cafe-gold' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <Icon size={20} />
                    </div>
                    
                    <div className="ml-4 mt-2">
                      <h4 className={`font-bold ${step.status === 'pending' ? 'text-gray-400' : 'text-cafe-dark'}`}>
                        {step.title}
                      </h4>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <Link 
            to="/menu"
            className="w-full block py-4 bg-cafe-dark text-cafe-gold rounded-xl font-bold text-lg hover:bg-gray-900 transition-colors"
          >
            Back to Menu
          </Link>
          
        </div>
      </div>
    </div>
  );
}
