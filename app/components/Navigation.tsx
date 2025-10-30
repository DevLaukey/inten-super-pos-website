'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-[#191E29]">
              Inten <span className="text-[#01C38D]">Super POS</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-[#191E29] hover:text-[#01C38D] transition-colors font-medium">
              Home
            </Link>
            <Link href="/features" className="text-[#191E29] hover:text-[#01C38D] transition-colors font-medium">
              Features
            </Link>
            <Link href="/pricing" className="text-[#191E29] hover:text-[#01C38D] transition-colors font-medium">
              Pricing
            </Link>
            <Link href="/about" className="text-[#191E29] hover:text-[#01C38D] transition-colors font-medium">
              About
            </Link>
            <Link href="/testimonials" className="text-[#191E29] hover:text-[#01C38D] transition-colors font-medium">
              Testimonials
            </Link>
            <Link href="/blog" className="text-[#191E29] hover:text-[#01C38D] transition-colors font-medium">
              Blog
            </Link>
            <Link href="/contact" className="text-[#191E29] hover:text-[#01C38D] transition-colors font-medium">
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="bg-[#01C38D] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#01a377] transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Get Started Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#191E29] focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className="block px-3 py-2 rounded-md text-[#191E29] hover:bg-[#01C38D] hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/features"
                className="block px-3 py-2 rounded-md text-[#191E29] hover:bg-[#01C38D] hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Features
              </Link>
              <Link
                href="/pricing"
                className="block px-3 py-2 rounded-md text-[#191E29] hover:bg-[#01C38D] hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 rounded-md text-[#191E29] hover:bg-[#01C38D] hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/testimonials"
                className="block px-3 py-2 rounded-md text-[#191E29] hover:bg-[#01C38D] hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Testimonials
              </Link>
              <Link
                href="/blog"
                className="block px-3 py-2 rounded-md text-[#191E29] hover:bg-[#01C38D] hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-2 rounded-md text-[#191E29] hover:bg-[#01C38D] hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/contact"
                className="block mx-3 my-2 px-4 py-2 bg-[#01C38D] text-white rounded-lg font-semibold text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Started Free
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
