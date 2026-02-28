const CONTACT_METHODS = [
  {
    id: 'email',
    title: 'Email',
    value: 'support@northstarcommerce.com',
    helper: 'Replies within 24 hours.',
  },
  {
    id: 'phone',
    title: 'Phone',
    value: '+1 (800) 555-0142',
    helper: 'Mon-Fri, 9:00 AM - 6:00 PM.',
  },
  {
    id: 'office',
    title: 'Office',
    value: '125 Market Street, San Francisco, CA',
    helper: 'Warehouse pickup by appointment.',
  },
];

function ContactInfoCards() {
  return (
    <section
      className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
      aria-label="Contact details"
    >
      {CONTACT_METHODS.map((method) => (
        <article
          key={method.id}
          className="card-surface card-hover rounded-2xl p-5"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-teal-700 text-xs font-bold uppercase tracking-wide text-white">
              {method.title.slice(0, 2)}
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
              {method.title}
            </p>
          </div>
          <h3 className="mt-3 text-base font-semibold text-slate-900">{method.value}</h3>
          <p className="mt-2 text-sm text-slate-600">{method.helper}</p>
        </article>
      ))}
    </section>
  );
}

export default ContactInfoCards;
