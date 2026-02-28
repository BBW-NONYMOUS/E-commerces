import { useState } from 'react';

const initialFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function ContactRequestForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [validationError, setValidationError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setValidationError('');
    setIsSubmitted(false);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setValidationError('Name, email, and message are required.');
      return;
    }

    setIsSubmitted(true);
    setFormData(initialFormState);
  };

  return (
    <section className="card-surface rounded-2xl p-5 sm:p-6">
      <h3 className="text-lg font-semibold text-slate-900">Send a message</h3>
      <p className="mt-2 text-sm text-slate-600">
        Use this form for product questions, orders, partnerships, or bulk inquiries.
      </p>

      {validationError && (
        <div className="mt-3 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {validationError}
        </div>
      )}
      {isSubmitted && (
        <div className="mt-3 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Message submitted. Our team will contact you soon.
        </div>
      )}

      <form className="mt-4 grid gap-3" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
            Name
            <input
              name="name"
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className="focus-ring w-full rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
            Email
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className="focus-ring w-full rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
          Subject (optional)
          <input
            name="subject"
            type="text"
            placeholder="Message subject"
            value={formData.subject}
            onChange={handleChange}
            className="focus-ring w-full rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
          Message
          <textarea
            name="message"
            placeholder="How can we help?"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className="focus-ring min-h-[120px] w-full resize-y rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
          />
        </label>

        <button
          type="submit"
          className="focus-ring inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          Submit message
        </button>
      </form>
    </section>
  );
}

export default ContactRequestForm;
