import Link from 'next/link';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import DemoModal from './components/DemoModal';

export default function Home() {
  return (
    <>
      <Navigation />
      <WhatsAppButton />
      <DemoModal />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#191E29] to-[#132D46] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Smart Sales.
                <br />
                <span className="text-[#01C38D]">Simple Management.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Transform your retail business with Inten Super POS. Cloud-based sales, inventory management, and real-time reporting designed specifically for Kenyan SMEs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="bg-[#01C38D] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#01a377] transition-all duration-300 shadow-lg hover:shadow-xl text-center"
                >
                  Get Started for Free
                </Link>
                <Link
                  href="/contact"
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#191E29] transition-all duration-300 text-center"
                >
                  Book a Demo
                </Link>
              </div>
              <div className="flex items-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#01C38D]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Free Training</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#01C38D]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Cloud Backup</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#01C38D]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-[#01C38D] to-[#01a377] p-8 rounded-2xl shadow-2xl">
                <div className="bg-white rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-32 bg-gradient-to-br from-[#01C38D] to-[#132D46] rounded-lg flex items-center justify-center text-white font-bold text-2xl">
                      POS Dashboard
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-20 bg-gray-100 rounded"></div>
                      <div className="h-20 bg-gray-100 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#191E29] mb-4">
              Everything You Need to Run Your Business
            </h2>
            <p className="text-lg text-[#696E79] max-w-2xl mx-auto">
              Powerful features designed to streamline operations and boost your revenue
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-[#01C38D]">
              <div className="w-14 h-14 bg-[#01C38D] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#191E29] mb-2">Sales Management</h3>
              <p className="text-[#696E79]">Process transactions quickly with an intuitive interface designed for speed and accuracy.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-[#01C38D]">
              <div className="w-14 h-14 bg-[#01C38D] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#191E29] mb-2">Inventory Control</h3>
              <p className="text-[#696E79]">Track stock levels in real-time, set reorder alerts, and never run out of popular items.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-[#01C38D]">
              <div className="w-14 h-14 bg-[#01C38D] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#191E29] mb-2">Smart Reports</h3>
              <p className="text-[#696E79]">Get detailed insights with sales reports, profit analysis, and business intelligence.</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-[#01C38D]">
              <div className="w-14 h-14 bg-[#01C38D] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#191E29] mb-2">Cloud Backup</h3>
              <p className="text-[#696E79]">Your data is automatically backed up to the cloud and accessible from anywhere.</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/features"
              className="inline-block bg-[#191E29] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#132D46] transition-all duration-300"
            >
              See All Features
            </Link>
          </div>
        </div>
      </section>

      {/* Trusted Partners Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#696E79] font-medium mb-8">
              Trusted by leading businesses across Kenya
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-70">
              <div className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-center h-24">
                <span className="text-xl font-bold text-[#191E29]">Retail Shop</span>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-center h-24">
                <span className="text-xl font-bold text-[#191E29]">Supermarket</span>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-center h-24">
                <span className="text-xl font-bold text-[#191E29]">Restaurant</span>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-center h-24">
                <span className="text-xl font-bold text-[#191E29]">Pharmacy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#132D46] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#01C38D] mb-2">500+</div>
              <div className="text-gray-300">Active Businesses</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#01C38D] mb-2">50K+</div>
              <div className="text-gray-300">Transactions Daily</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#01C38D] mb-2">99.9%</div>
              <div className="text-gray-300">Uptime</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-[#01C38D] mb-2">24/7</div>
              <div className="text-gray-300">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#191E29] mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-[#696E79] mb-8 max-w-2xl mx-auto">
            Join hundreds of Kenyan businesses already using Inten Super POS. Start your free trial today with no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-[#01C38D] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#01a377] transition-all duration-300 shadow-lg"
            >
              Try for Free
            </Link>
            <a
              href="https://wa.me/254700000000"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#20ba5a] transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Talk to Us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
