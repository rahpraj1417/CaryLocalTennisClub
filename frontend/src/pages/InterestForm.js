import React, { useState } from 'react';

const InterestForm = () => {
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', skillLevel: 'Beginner', heardAbout: '', notes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email address';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🎾</div>
        <h2 className="text-3xl font-bold text-green-800 mb-3">Welcome to the Club!</h2>
        <p className="text-gray-600 mb-6">Thank you, <strong>{form.fullName}</strong>! We've received your interest form and will be in touch within 2-3 business days.</p>
        <div className="bg-green-50 rounded-xl p-4 text-sm text-gray-600 mb-6">
          <p><strong>Next Steps:</strong></p>
          <ol className="list-decimal list-inside mt-2 space-y-1 text-left">
            <li>Check your email ({form.email}) for confirmation</li>
            <li>We'll reach out to schedule your first session</li>
            <li>Review our membership plans</li>
          </ol>
        </div>
        <button onClick={() => { setSubmitted(false); setForm({ fullName: '', email: '', phone: '', skillLevel: 'Beginner', heardAbout: '', notes: '' }); }}
          className="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-600">
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-green-800 mb-2">Join Our Club 🎾</h1>
        <p className="text-gray-500">Fill out this form and we'll get you started!</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
            <input
              type="text" value={form.fullName}
              onChange={e => setForm({ ...form, fullName: e.target.value })}
              placeholder="Jane Smith"
              className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.fullName ? 'border-red-400' : 'border-gray-300'}`}
            />
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
            <input
              type="email" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="jane@example.com"
              className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.email ? 'border-red-400' : 'border-gray-300'}`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input
              type="tel" value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              placeholder="(919) 555-0123"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Skill Level</label>
            <select
              value={form.skillLevel}
              onChange={e => setForm({ ...form, skillLevel: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {['Beginner', 'Intermediate', 'Advanced', 'Pro'].map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">How did you hear about us?</label>
            <select
              value={form.heardAbout}
              onChange={e => setForm({ ...form, heardAbout: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select an option</option>
              {['Friend/Family', 'Social Media', 'Google Search', 'Nextdoor', 'Flyer/Poster', 'Other'].map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
            <textarea
              rows={3} value={form.notes}
              onChange={e => setForm({ ...form, notes: e.target.value })}
              placeholder="Tell us anything else you'd like us to know..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button type="submit" className="w-full bg-green-700 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors">
            Submit Interest Form 🎾
          </button>
        </form>
      </div>
    </div>
  );
};

export default InterestForm;
