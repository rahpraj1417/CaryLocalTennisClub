import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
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
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-green-800 mb-2">Contact Us 🎾</h1>
        <p className="text-gray-500">We'd love to hear from you!</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-2xl font-bold text-green-800 mb-2">Message Sent!</h3>
              <p className="text-gray-600">We'll get back to you within 24 hours.</p>
              <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', message: '' }); }} className="mt-4 text-green-700 underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-bold text-green-800 mb-4">Send a Message</h2>
              {[['name', 'Full Name', 'text'], ['email', 'Email Address', 'email'], ['phone', 'Phone (optional)', 'tel']].map(([field, label, type]) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  <input
                    type={type}
                    value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                    className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 ${errors[field] ? 'border-red-400' : 'border-gray-300'}`}
                  />
                  {errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>}
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.message ? 'border-red-400' : 'border-gray-300'}`}
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full bg-green-700 text-white py-3 rounded-lg font-bold hover:bg-green-600 transition-colors">
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-green-800 mb-4">Club Information</h2>
            <div className="space-y-3 text-gray-700">
              <div className="flex items-start gap-3"><span className="text-2xl">📍</span><div><strong>Address</strong><br />123 Tennis Court Dr<br />Cary, NC 27511</div></div>
              <div className="flex items-start gap-3"><span className="text-2xl">📞</span><div><strong>Phone</strong><br />(919) 555-TENNIS</div></div>
              <div className="flex items-start gap-3"><span className="text-2xl">✉️</span><div><strong>Email</strong><br />info@carylocaltennis.com</div></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-green-800 mb-4">Hours of Operation</h2>
            <div className="space-y-2 text-sm text-gray-700">
              {[['Monday – Friday', '7:00 AM – 9:00 PM'], ['Saturday', '7:00 AM – 8:00 PM'], ['Sunday', '8:00 AM – 7:00 PM'], ['Holidays', '8:00 AM – 6:00 PM']].map(([day, hours]) => (
                <div key={day} className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="font-medium">{day}</span>
                  <span className="text-green-700">{hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-700 to-green-600 rounded-2xl p-6 text-white">
            <h2 className="text-xl font-bold mb-2">🗺️ Location</h2>
            <p className="text-green-200 text-sm">Located in the heart of Cary, NC near the Koka Booth Amphitheatre area. Free parking available.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
