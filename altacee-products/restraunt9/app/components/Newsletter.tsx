'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate newsletter signup
    if (email && email.includes('@')) {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 5000);
    } else {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Stay Updated with Our Latest Offers
        </h2>
        <p className="text-amber-50 text-lg mb-8 max-w-2xl mx-auto">
          Subscribe to our newsletter and be the first to know about special events, seasonal menus, and exclusive promotions.
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-6 py-3 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-300"
              required
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-amber-800 to-orange-800 hover:from-amber-900 hover:to-orange-900 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105 whitespace-nowrap"
            >
              Subscribe
            </button>
          </div>

          {status === 'success' && (
            <p className="mt-4 text-white font-medium">Thank you for subscribing!</p>
          )}
          {status === 'error' && (
            <p className="mt-4 text-red-200 font-medium">Please enter a valid email address.</p>
          )}
        </form>
      </div>
    </section>
  );
}
