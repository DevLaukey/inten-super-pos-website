import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

export const metadata = {
  title: "Blog - Inten Super POS",
  description: "Tips, insights, and guides for Kenyan SMEs and retail businesses",
};

export default function Blog() {
  const posts = [
    {
      title: "Top 5 Benefits of Using a POS System in Kenya",
      excerpt: "Discover how a modern POS system can transform your retail business and increase profitability in the Kenyan market.",
      category: "Business Tips",
      date: "Jan 15, 2025",
      readTime: "5 min read",
      image: "📊"
    },
    {
      title: "How to Reduce Inventory Shrinkage in Your Store",
      excerpt: "Learn practical strategies to minimize stock loss and improve your bottom line with smart inventory management.",
      category: "Inventory Management",
      date: "Jan 12, 2025",
      readTime: "7 min read",
      image: "📦"
    },
    {
      title: "Understanding M-Pesa Integration for Your Business",
      excerpt: "A complete guide to accepting M-Pesa payments and streamlining your checkout process for Kenyan customers.",
      category: "Payment Solutions",
      date: "Jan 10, 2025",
      readTime: "6 min read",
      image: "💰"
    },
    {
      title: "5 Ways to Improve Customer Experience in Retail",
      excerpt: "Simple yet effective strategies to enhance customer satisfaction and build loyalty in your retail store.",
      category: "Customer Service",
      date: "Jan 8, 2025",
      readTime: "5 min read",
      image: "👥"
    },
    {
      title: "KRA Compliance: What Kenyan Businesses Need to Know",
      excerpt: "Essential information about KRA tax compliance and how modern POS systems help you stay compliant.",
      category: "Compliance",
      date: "Jan 5, 2025",
      readTime: "8 min read",
      image: "📋"
    },
    {
      title: "Cloud vs On-Premise POS: Which is Right for You?",
      excerpt: "Compare the pros and cons of cloud-based and on-premise POS systems to make the best choice for your business.",
      category: "Technology",
      date: "Jan 3, 2025",
      readTime: "6 min read",
      image: "☁️"
    },
    {
      title: "How to Train Your Staff on New POS Software",
      excerpt: "Best practices for training your team to use your new POS system efficiently and confidently.",
      category: "Training",
      date: "Dec 28, 2024",
      readTime: "5 min read",
      image: "🎓"
    },
    {
      title: "Maximizing Profit Margins in Retail Business",
      excerpt: "Data-driven strategies to analyze your sales reports and optimize pricing for better profit margins.",
      category: "Business Growth",
      date: "Dec 25, 2024",
      readTime: "7 min read",
      image: "📈"
    },
    {
      title: "Managing Multiple Store Locations Effectively",
      excerpt: "Tips for managing inventory, staff, and operations across multiple retail locations in Kenya.",
      category: "Multi-location",
      date: "Dec 22, 2024",
      readTime: "6 min read",
      image: "🏪"
    }
  ];

  const categories = [
    "All Articles",
    "Business Tips",
    "Inventory Management",
    "Payment Solutions",
    "Customer Service",
    "Compliance",
    "Technology"
  ];

  return (
    <>
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#191E29] to-[#132D46] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Insights & <span className="text-[#01C38D]">Resources</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Tips, guides, and industry insights to help your Kenyan business succeed
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#01C38D] to-[#01a377] rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
              <div className="p-8 md:p-12 text-white">
                <span className="inline-block bg-white bg-opacity-20 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  Featured Article
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Top 5 Benefits of Using a POS System in Kenya
                </h2>
                <p className="text-lg mb-6 opacity-90">
                  Discover how a modern POS system can transform your retail business and increase profitability in the Kenyan market.
                </p>
                <div className="flex items-center gap-4 text-sm mb-6 opacity-80">
                  <span>Jan 15, 2025</span>
                  <span>•</span>
                  <span>5 min read</span>
                </div>
                <Link
                  href="#"
                  className="inline-block bg-white text-[#01C38D] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300"
                >
                  Read Article
                </Link>
              </div>
              <div className="bg-white p-12 flex items-center justify-center text-9xl">
                📊
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  index === 0
                    ? 'bg-[#01C38D] text-white'
                    : 'bg-white text-[#696E79] hover:bg-[#01C38D] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                <div className="bg-gradient-to-br from-[#01C38D] to-[#01a377] p-12 flex items-center justify-center text-6xl">
                  {post.image}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-block bg-[#01C38D] bg-opacity-10 text-[#01C38D] px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                    <span className="text-xs text-[#696E79]">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#191E29] mb-3 group-hover:text-[#01C38D] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[#696E79] text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#696E79]">{post.date}</span>
                    <Link
                      href="#"
                      className="text-[#01C38D] font-semibold text-sm hover:underline"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="bg-[#191E29] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#132D46] transition-all duration-300">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-[#132D46] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Stay Updated
          </h2>
          <p className="text-lg mb-8 text-gray-300">
            Subscribe to our newsletter for the latest tips, insights, and updates delivered to your inbox
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#01C38D] text-[#191E29]"
              required
            />
            <button
              type="submit"
              className="bg-[#01C38D] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#01a377] transition-all duration-300 shadow-lg"
            >
              Subscribe
            </button>
          </form>
          <p className="text-sm text-gray-400 mt-4">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#191E29] mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-[#696E79] mb-8">
            Join hundreds of Kenyan businesses using Inten Super POS
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-[#01C38D] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#01a377] transition-all duration-300 shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              href="/features"
              className="bg-[#191E29] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#132D46] transition-all duration-300 shadow-lg"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
