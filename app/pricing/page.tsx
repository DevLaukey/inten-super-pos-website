import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

export const metadata = {
  title: "Pricing - Inten Super POS",
  description: "Affordable pricing plans for Kenyan businesses. Free training and first-month trial included.",
};

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "KSh 2,999",
      period: "/month",
      description: "Perfect for small shops and kiosks",
      features: [
        "1 User Account",
        "Up to 500 products",
        "Basic Sales Reports",
        "Inventory Management",
        "M-Pesa Integration",
        "Receipt Printing",
        "Email Support",
        "Cloud Backup"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Professional",
      price: "KSh 5,999",
      period: "/month",
      description: "Ideal for growing retail businesses",
      features: [
        "Up to 5 User Accounts",
        "Unlimited Products",
        "Advanced Reports & Analytics",
        "Multi-location Support",
        "Customer Management",
        "Employee Management",
        "Priority Support",
        "API Access",
        "Custom Receipts",
        "Loyalty Programs"
      ],
      cta: "Get Started",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large businesses and chains",
      features: [
        "Unlimited Users",
        "Unlimited Products",
        "Multiple Branches",
        "Advanced Integrations",
        "Dedicated Account Manager",
        "24/7 Phone Support",
        "Custom Features",
        "On-site Training",
        "White Label Options",
        "SLA Guarantee"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <>
      <Navigation />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#191E29] to-[#132D46] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Simple, <span className="text-[#01C38D]">Transparent Pricing</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Choose the plan that fits your business. All plans include free training and first-month trial.
          </p>
          <div className="inline-flex items-center gap-2 bg-[#01C38D] text-white px-6 py-3 rounded-lg">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">Free Training & First Month Trial</span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                  plan.popular ? 'border-4 border-[#01C38D] transform md:scale-105' : 'border border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-[#01C38D] text-white text-center py-2 font-semibold text-sm">
                    MOST POPULAR
                  </div>
                )}
                <div className={`p-8 ${plan.popular ? 'pt-14' : ''}`}>
                  <h3 className="text-2xl font-bold text-[#191E29] mb-2">{plan.name}</h3>
                  <p className="text-[#696E79] mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-[#191E29]">{plan.price}</span>
                    <span className="text-[#696E79]">{plan.period}</span>
                  </div>
                  <Link
                    href="/contact"
                    className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 mb-8 ${
                      plan.popular
                        ? 'bg-[#01C38D] text-white hover:bg-[#01a377] shadow-md'
                        : 'bg-[#191E29] text-white hover:bg-[#132D46]'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                  <ul className="space-y-4">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-[#01C38D] mr-3 flex-shrink-0 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-[#696E79]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#191E29] mb-4">
              What's Included in Every Plan
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-12 h-12 bg-[#01C38D] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-semibold text-[#191E29] mb-2">Free Training</h3>
              <p className="text-sm text-[#696E79]">Comprehensive onboarding for your team</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-12 h-12 bg-[#01C38D] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h3 className="font-semibold text-[#191E29] mb-2">Cloud Backup</h3>
              <p className="text-sm text-[#696E79]">Automatic daily backups included</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-12 h-12 bg-[#01C38D] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-semibold text-[#191E29] mb-2">Free Updates</h3>
              <p className="text-sm text-[#696E79]">Always get the latest features</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
              <div className="w-12 h-12 bg-[#01C38D] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-[#01C38D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-[#191E29] mb-2">24/7 Support</h3>
              <p className="text-sm text-[#696E79]">We're always here to help</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#191E29] mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-[#191E29] mb-2">
                Can I switch plans later?
              </h3>
              <p className="text-[#696E79]">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-[#191E29] mb-2">
                Is there a setup fee?
              </h3>
              <p className="text-[#696E79]">
                No setup fees. We include free training and onboarding with all plans to get you started quickly.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-[#191E29] mb-2">
                What payment methods do you accept?
              </h3>
              <p className="text-[#696E79]">
                We accept M-Pesa, bank transfers, and credit/debit cards. Monthly and annual billing options available.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-[#191E29] mb-2">
                Can I cancel anytime?
              </h3>
              <p className="text-[#696E79]">
                Yes, there are no long-term contracts. You can cancel your subscription at any time with no penalties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#132D46] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 text-gray-300">
            Start your free trial today. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-[#01C38D] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#01a377] transition-all duration-300 shadow-lg"
            >
              Start Free Trial
            </Link>
            <a
              href="https://wa.me/254700000000"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#132D46] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg"
            >
              Talk to Sales
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
