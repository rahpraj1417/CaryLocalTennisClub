import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Basic', price: '$25', period: '/month', color: 'border-gray-300',
    headerColor: 'bg-gray-100',
    features: ['Access to public courts', 'Weekly doubles (2x/month)', 'Club newsletter', 'Member directory'],
    notIncluded: ['Tournament priority', 'Guest passes', 'Coaching discounts', 'Family included'],
  },
  {
    name: 'Premium', price: '$45', period: '/month', color: 'border-green-500', featured: true,
    headerColor: 'bg-green-700',
    features: ['Access to all courts', 'Unlimited weekly doubles', 'Club newsletter', 'Member directory', 'Tournament priority registration', '2 guest passes/month', '10% coaching discount'],
    notIncluded: ['Family included'],
  },
  {
    name: 'Family', price: '$65', period: '/month', color: 'border-yellow-400',
    headerColor: 'bg-yellow-500',
    features: ['Access to all courts', 'Unlimited weekly doubles', 'Club newsletter', 'Member directory', 'Tournament priority registration', '4 guest passes/month', '15% coaching discount', 'Up to 4 family members'],
    notIncluded: [],
  },
];

const faqs = [
  { q: 'How do I cancel my membership?', a: 'You can cancel anytime with 30 days notice. Contact us at info@carylocaltennis.com.' },
  { q: 'Are there joining fees?', a: "No joining fees! Just your first month's membership." },
  { q: 'Can I upgrade or downgrade?', a: 'Yes, you can change your plan at any time. Changes take effect the following month.' },
  { q: 'Is there a trial period?', a: 'We offer a 2-week free trial for new members. No credit card required.' },
];

const Membership = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-green-800 mb-2">Membership Plans 🎾</h1>
        <p className="text-gray-500 text-lg">Choose the plan that's right for you</p>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {plans.map(plan => (
          <div key={plan.name} className={`rounded-2xl border-2 overflow-hidden shadow-lg ${plan.color} ${plan.featured ? 'scale-105 shadow-xl' : ''}`}>
            {plan.featured && <div className="bg-green-700 text-white text-center py-1 text-sm font-bold">Most Popular</div>}
            <div className={`${plan.headerColor} p-6 text-center ${plan.featured ? 'text-white' : 'text-gray-800'}`}>
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className={`text-sm ${plan.featured ? 'text-green-200' : 'text-gray-500'}`}>{plan.period}</span>
              </div>
            </div>
            <div className="p-6 bg-white">
              <ul className="space-y-2 mb-6">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-green-600 mt-0.5">✓</span>{f}
                  </li>
                ))}
                {plan.notIncluded.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-400 line-through">
                    <span className="mt-0.5">✗</span>{f}
                  </li>
                ))}
              </ul>
              <Link
                to="/interest"
                className={`block text-center py-2 rounded-lg font-bold transition-colors ${
                  plan.featured
                    ? 'bg-green-700 text-white hover:bg-green-600'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                Get Started
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Benefits */}
      <section className="bg-green-50 rounded-2xl p-8 mb-12">
        <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">Member Benefits 🎾</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ['🏟️', 'Court Access', 'Book courts online'],
            ['🏆', 'Tournaments', 'Compete year-round'],
            ['👨‍🏫', 'Coaching', 'Expert instruction'],
            ['🤝', 'Community', 'Meet fellow players'],
          ].map(([emoji, title, desc]) => (
            <div key={title} className="text-center p-4">
              <div className="text-4xl mb-2">{emoji}</div>
              <h4 className="font-bold text-green-800">{title}</h4>
              <p className="text-sm text-gray-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-green-800 mb-6 text-center">Frequently Asked Questions</h2>
        <div className="space-y-3 max-w-2xl mx-auto">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full text-left px-4 py-3 font-medium text-gray-800 hover:bg-gray-50 flex justify-between items-center"
              >
                {faq.q}
                <span>{openFaq === i ? '▲' : '▼'}</span>
              </button>
              {openFaq === i && <div className="px-4 pb-3 text-gray-600 text-sm">{faq.a}</div>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Membership;
