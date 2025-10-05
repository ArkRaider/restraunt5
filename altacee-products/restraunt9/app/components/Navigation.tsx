'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${
      isScrolled
        ? 'bg-gradient-to-r from-rose-600/95 via-orange-500/95 to-amber-500/95 shadow-lg backdrop-blur-lg'
        : 'bg-gradient-to-b from-amber-900/30 via-orange-800/15 to-transparent backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            {/* Tandoor Icon/Logo */}
            <div className={`relative transition-all duration-300 ${
              isScrolled ? 'scale-100' : 'scale-110'
            }`}>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                isScrolled
                  ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg'
                  : 'bg-gradient-to-br from-amber-300 to-orange-400 shadow-xl'
              }`}>
                {/* Flame/Tandoor Symbol */}
                <svg
                  className="w-6 h-6 sm:w-7 sm:h-7 text-white transform group-hover:scale-110 transition-transform"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  {/* Stylized flame representing tandoor heat */}
                  <path d="M12 2C12 2 9 6 9 10C9 12.2091 10.7909 14 13 14C13 14 13 11.5 15 11.5C17 11.5 17 14 17 14C19.2091 14 21 12.2091 21 10C21 6 18 2 18 2C18 2 17 5 15 7C13.5 5.5 12 2 12 2Z" />
                  <path d="M12 14C12 14 10 16.5 10 19C10 20.6569 11.3431 22 13 22C14.6569 22 16 20.6569 16 19C16 16.5 14 14 14 14C14 14 13.5 15.5 12 14Z" opacity="0.7"/>
                </svg>
              </div>
              {/* Decorative ring around logo */}
              <div className={`absolute inset-0 rounded-full border-2 transition-all duration-300 ${
                isScrolled
                  ? 'border-amber-300/50 scale-110'
                  : 'border-amber-200/60 scale-110 animate-pulse'
              }`}></div>
            </div>

            {/* Restaurant Name */}
            <div className="flex flex-col">
              <div className={`text-xl sm:text-2xl font-bold transition-all duration-300 leading-tight ${
                isScrolled ? 'text-white' : 'text-amber-50 drop-shadow-lg'
              }`}>
                Magnificent Tandoor
              </div>
              <div className={`text-xs font-medium tracking-wider transition-all duration-300 ${
                isScrolled ? 'text-amber-100' : 'text-amber-200/90 drop-shadow-md'
              }`}>
                AUTHENTIC INDIAN CUISINE
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className={`transition-colors font-medium ${
              isScrolled ? 'text-white hover:text-amber-100' : 'text-amber-50 hover:text-amber-200 drop-shadow-md'
            }`}>
              Home
            </Link>
            <Link href="/menu" className={`transition-colors font-medium ${
              isScrolled ? 'text-white hover:text-amber-100' : 'text-amber-50 hover:text-amber-200 drop-shadow-md'
            }`}>
              Menu
            </Link>
            <Link href="/about" className={`transition-colors font-medium ${
              isScrolled ? 'text-white hover:text-amber-100' : 'text-amber-50 hover:text-amber-200 drop-shadow-md'
            }`}>
              About Us
            </Link>
            <Link href="/reservation" className={`transition-colors font-medium ${
              isScrolled ? 'text-white hover:text-amber-100' : 'text-amber-50 hover:text-amber-200 drop-shadow-md'
            }`}>
              Reservations
            </Link>
            <Link href="/contact" className={`transition-colors font-medium ${
              isScrolled ? 'text-white hover:text-amber-100' : 'text-amber-50 hover:text-amber-200 drop-shadow-md'
            }`}>
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/reservation"
              className={`px-6 py-2 rounded-full font-semibold transition-all shadow-md hover:shadow-lg ${
                isScrolled
                  ? 'bg-white text-rose-600 hover:bg-amber-50'
                  : 'bg-amber-500 hover:bg-amber-600 text-white'
              }`}
            >
              Reserve Table
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 transition-colors ${
              isScrolled ? 'text-white' : 'text-amber-50 drop-shadow-md'
            }`}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden py-4 border-t transition-colors ${
            isScrolled ? 'border-rose-400/50' : 'border-amber-800/30'
          }`}>
            <div className="flex flex-col space-y-4">
              <Link href="/" className={`transition-colors ${
                isScrolled ? 'text-white hover:text-amber-100' : 'text-amber-50 hover:text-amber-200'
              }`} onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link href="/menu" className={`transition-colors ${
                isScrolled ? 'text-white hover:text-amber-100' : 'text-amber-50 hover:text-amber-200'
              }`} onClick={() => setIsMenuOpen(false)}>
                Menu
              </Link>
              <Link href="/about" className={`transition-colors ${
                isScrolled ? 'text-white hover:text-amber-100' : 'text-amber-50 hover:text-amber-200'
              }`} onClick={() => setIsMenuOpen(false)}>
                About Us
              </Link>
              <Link href="/reservation" className={`transition-colors ${
                isScrolled ? 'text-white hover:text-amber-100' : 'text-amber-50 hover:text-amber-200'
              }`} onClick={() => setIsMenuOpen(false)}>
                Reservations
              </Link>
              <Link href="/contact" className={`transition-colors ${
                isScrolled ? 'text-white hover:text-amber-100' : 'text-amber-50 hover:text-amber-200'
              }`} onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
              <Link
                href="/reservation"
                className={`px-6 py-2 rounded-full font-semibold text-center transition-all ${
                  isScrolled
                    ? 'bg-white text-rose-600 hover:bg-amber-50'
                    : 'bg-amber-500 hover:bg-amber-600 text-white'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Reserve Table
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
