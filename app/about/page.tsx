import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

export const metadata = {
  title: "About Us - Inten Super POS",
  description: "Learn about Inten Super POS - empowering Kenyan businesses with modern technology",
};

export default function About() {
  return (
    <>
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#191E29] to-[#132D46] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-[#01C38D]">Inten Super POS</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Empowering Kenyan businesses with modern, affordable, and reliable point-of-sale solutions
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#191E29] mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-[#696E79] leading-relaxed">
                <p>
                  Founded in 2020, Inten Super POS was born from a simple observation: many Kenyan SMEs were struggling with outdated, expensive, or overly complex business management systems.
                </p>
                <p>
                  We set out to change that by creating a point-of-sale system that is powerful yet simple, affordable yet feature-rich, and specifically designed for the Kenyan market.
                </p>
                <p>
                  Today, we proudly serve over 500 businesses across Kenya, from small kiosks to large retail chains, helping them streamline operations, reduce costs, and grow their revenue.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#01C38D] to-[#01a377] p-8 rounded-2xl">
              <div className="bg-white rounded-xl p-8 text-center">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-4xl font-bold text-[#01C38D] mb-2">500+</div>
                    <div className="text-sm text-[#696E79]">Happy Clients</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-[#01C38D] mb-2">3+</div>
                    <div className="text-sm text-[#696E79]">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-[#01C38D] mb-2">50K+</div>
                    <div className="text-sm text-[#696E79]">Daily Transactions</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-[#01C38D] mb-2">24/7</div>
                    <div className="text-sm text-[#696E79]">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-[#01C38D] bg-opacity-10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#191E29] mb-4">Our Mission</h3>
              <p className="text-[#696E79] leading-relaxed">
                To empower every Kenyan business, regardless of size, with world-class technology that simplifies operations, increases efficiency, and drives growth. We believe that modern business tools should be accessible and affordable for all.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-[#01C38D] bg-opacity-10 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-[#191E29] mb-4">Our Vision</h3>
              <p className="text-[#696E79] leading-relaxed">
                To become the leading business management platform in East Africa, transforming how businesses operate through innovation, reliability, and exceptional customer service. We envision a future where every business has the tools to thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#191E29] mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-[#696E79] max-w-2xl mx-auto">
              These principles guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#01C38D] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#191E29] mb-2">Reliability</h3>
              <p className="text-[#696E79]">We build systems you can depend on, with 99.9% uptime and robust support.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#01C38D] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#191E29] mb-2">Innovation</h3>
              <p className="text-[#696E79]">Continuously improving and adapting to meet the evolving needs of businesses.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#01C38D] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#191E29] mb-2">Customer First</h3>
              <p className="text-[#696E79]">Your success is our success. We listen, adapt, and deliver exceptional service.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#01C38D] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#191E29] mb-2">Affordability</h3>
              <p className="text-[#696E79]">World-class technology shouldn't break the bank. Fair pricing for all.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-20 bg-[#132D46] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Partners & Integrations
            </h2>
            <p className="text-gray-300">
              We work with leading technology providers to deliver the best experience
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['M-Pesa', 'Safaricom', 'KRA', 'Major Banks'].map((partner, index) => (
              <div key={index} className="bg-white bg-opacity-10 p-6 rounded-xl text-center">
                <div className="text-lg font-semibold">{partner}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#191E29] mb-6">
            Join Our Growing Community
          </h2>
          <p className="text-lg text-[#696E79] mb-8">
            Be part of the success story. Start transforming your business today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-[#01C38D] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#01a377] transition-all duration-300 shadow-lg"
            >
              Get Started
            </Link>
            <Link
              href="/testimonials"
              className="bg-[#191E29] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#132D46] transition-all duration-300 shadow-lg"
            >
              Read Success Stories
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
