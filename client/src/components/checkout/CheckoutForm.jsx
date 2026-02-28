import { useState } from 'react';

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  address: '',
  notes: '',
};

function CheckoutForm({ isSubmitting, onSubmit }) {
  const [formData, setFormData] = useState(initialFormState);
  const [validationError, setValidationError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setValidationError('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.address.trim()) {
      setValidationError('Name, email, and address are required.');
      return;
    }

    await onSubmit({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      notes: formData.notes.trim(),
    });

    setFormData(initialFormState);
  };

  return (
    <form className="grid gap-3" onSubmit={handleSubmit}>
      {validationError && (
        <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {validationError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
          Full name
          <input
            name="name"
            type="text"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
            disabled={isSubmitting}
            className="focus-ring w-full rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
          Email
          <input
            name="email"
            type="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
            className="focus-ring w-full rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
          Phone (optional)
          <input
            name="phone"
            type="tel"
            placeholder="Phone number"
            value={formData.phone}
            onChange={handleChange}
            disabled={isSubmitting}
            className="focus-ring w-full rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
          Shipping address
          <input
            name="address"
            type="text"
            placeholder="Street, city, postal code"
            value={formData.address}
            onChange={handleChange}
            disabled={isSubmitting}
            className="focus-ring w-full rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
        Order notes (optional)
        <textarea
          name="notes"
          placeholder="Add delivery notes or special requests"
          value={formData.notes}
          onChange={handleChange}
          disabled={isSubmitting}
          className="focus-ring min-h-[90px] w-full resize-y rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
        />
      </label>

      <button
        type="submit"
        className="focus-ring inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Placing order...' : 'Place order'}
      </button>
    </form>
  );
}

export default CheckoutForm;
