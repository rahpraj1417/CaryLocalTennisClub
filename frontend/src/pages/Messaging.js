import React, { useState } from 'react';

const Messaging = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-green-800 mb-2">Message Us 🎾</h1>
        <p className="text-gray-500">Get in touch with our club organizers</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Message form */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-3">✅</div>
              <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
              <p className="text-gray-500 text-sm">We'll get back to you soon.</p>
              <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', message: '' }); }}
                className="mt-4 text-green-700 underline text-sm">Send another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-bold text-green-800">Send a Message</h2>
              {[['name', 'Your Name *', 'text'], ['email', 'Email', 'email'], ['phone', 'Phone', 'tel']].map(([field, label, type]) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  <input
                    type={type} value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                    className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 ${errors[field] ? 'border-red-400' : 'border-gray-300'}`}
                  />
                  {errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>}
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                <textarea rows={4} value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.message ? 'border-red-400' : 'border-gray-300'}`} />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full bg-green-700 text-white py-2 rounded-lg font-bold hover:bg-green-600">Send Message</button>
            </form>
          )}
        </div>

        {/* Contact info */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-green-800 mb-4">Direct Contact</h2>
            <div className="space-y-3">
              <a href="tel:+19195550000" className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                <span className="text-2xl">📞</span>
                <div>
                  <p className="font-medium text-gray-800">Call Us</p>
                  <p className="text-sm text-gray-500">(919) 555-TENNIS</p>
                </div>
              </a>
              <a href="sms:+19195550000" className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <span className="text-2xl">💬</span>
                <div>
                  <p className="font-medium text-gray-800">Text Us</p>
                  <p className="text-sm text-gray-500">(919) 555-TENNIS</p>
                </div>
              </a>
              <a href="mailto:info@carylocaltennis.com" className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors">
                <span className="text-2xl">✉️</span>
                <div>
                  <p className="font-medium text-gray-800">Email Us</p>
                  <p className="text-sm text-gray-500">info@carylocaltennis.com</p>
                </div>
              </a>
            </div>
          </div>
          <div className="bg-green-700 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-lg mb-2">🎾 Quick Response</h3>
            <p className="text-green-200 text-sm">We typically respond within a few hours during club hours (7am – 9pm daily).</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messaging;
