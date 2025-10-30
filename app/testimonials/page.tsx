'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Jane Wanjiku",
      business: "Wanjiku's Fashion Boutique",
      location: "Nairobi",
      image: "👩🏾‍💼",
      rating: 5,
      text: "Inten Super POS transformed how I run my boutique. The inventory tracking is exceptional, and I can now see which items are selling fast. Sales have increased by 40% since we started using it!",
      highlight: "40% sales increase"
    },
    {
      name: "Peter Kimani",
      business: "Kimani Electronics",
      location: "Mombasa",
      image: "👨🏾‍💼",
      rating: 5,
      text: "The best investment for my electronics shop. The system is fast, reliable, and the customer support team is always available. M-Pesa integration works perfectly!",
      highlight: "Excellent support"
    },
    {
      name: "Sarah Akinyi",
      business: "Fresh Mart Supermarket",
      location: "Kisumu",
      image: "👩🏾",
      rating: 5,
      text: "Managing multiple branches was a nightmare before Inten Super POS. Now I can monitor all locations from my phone. The reporting feature helps me make better business decisions daily.",
      highlight: "Multi-branch management"
    },
    {
      name: "David Mwangi",
      business: "Mwangi Pharmacy",
      location: "Nakuru",
      image: "👨🏾",
      rating: 5,
      text: "As a pharmacist, accuracy is crucial. This system helps us track expiry dates, manage prescriptions, and maintain proper stock levels. It's been a game-changer for our pharmacy.",
      highlight: "Perfect for healthcare"
    },
    {
      name: "Grace Njeri",
      business: "Njeri's Restaurant",
      location: "Nairobi",
      image: "👩🏾‍🍳",
      rating: 5,
      text: "The POS system is incredibly user-friendly. Our waiters learned it in just one day! The table management and kitchen display features have improved our service speed significantly.",
      highlight: "Easy to learn"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <>
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#191E29] to-[#132D46] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Success <span className="text-[#01C38D]">Stories</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how Kenyan businesses are thriving with Inten Super POS
          </p>
        </div>
      </section>

      {/* Featured Carousel */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#01C38D] to-[#01a377] rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="bg-white rounded-2xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="text-center md:text-left">
                  <div className="text-6xl mb-4">{currentTestimonial.image}</div>
                  <h3 className="text-2xl font-bold text-[#191E29] mb-1">{currentTestimonial.name}</h3>
                  <p className="text-[#01C38D] font-semibold mb-1">{currentTestimonial.business}</p>
                  <p className="text-[#696E79] text-sm mb-4">{currentTestimonial.location}</p>
                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <div className="inline-block bg-[#01C38D] bg-opacity-10 text-[#01C38D] px-4 py-2 rounded-full text-sm font-semibold">
                    {currentTestimonial.highlight}
                  </div>
                </div>
                <div className="flex-1">
                  <svg className="w-10 h-10 text-[#01C38D] mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-lg text-[#696E79] leading-relaxed italic mb-6">
                    "{currentTestimonial.text}"
                  </p>
                </div>
              </div>
              <div className="flex justify-center gap-4 mt-8">
                <button
                  onClick={prevTestimonial}
                  className="bg-[#191E29] text-white p-3 rounded-full hover:bg-[#132D46] transition-all duration-300"
                  aria-label="Previous testimonial"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={nextTestimonial}
                  className="bg-[#191E29] text-white p-3 rounded-full hover:bg-[#132D46] transition-all duration-300"
                  aria-label="Next testimonial"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <div className="flex justify-center gap-2 mt-4">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'bg-[#01C38D] w-8' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#191E29] mb-4">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-4xl">{testimonial.image}</div>
                  <div>
                    <h3 className="font-bold text-[#191E29]">{testimonial.name}</h3>
                    <p className="text-sm text-[#01C38D] font-medium">{testimonial.business}</p>
                    <p className="text-xs text-[#696E79]">{testimonial.location}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[#696E79] text-sm leading-relaxed">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#132D46] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by Businesses Across Kenya
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#01C38D] mb-2">500+</div>
              <div className="text-gray-300">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#01C38D] mb-2">4.9/5</div>
              <div className="text-gray-300">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#01C38D] mb-2">98%</div>
              <div className="text-gray-300">Customer Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#01C38D] mb-2">47</div>
              <div className="text-gray-300">Counties Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#191E29] mb-6">
            Join Our Success Stories
          </h2>
          <p className="text-lg text-[#696E79] mb-8">
            Start your journey to business growth today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-[#01C38D] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#01a377] transition-all duration-300 shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              href="/pricing"
              className="bg-[#191E29] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#132D46] transition-all duration-300 shadow-lg"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
