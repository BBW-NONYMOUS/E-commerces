function CommunityPage({ isEmbedded = false }) {
  const features = [
    {
      id: 'forum',
      title: 'Community Forum',
      description:
        'Connect with other users, share practical setups, and get recommendations from the community.',
    },
    {
      id: 'reviews',
      title: 'Verified Reviews',
      description:
        'Read detailed feedback from verified buyers before choosing your next product.',
    },
    {
      id: 'guides',
      title: 'Product Guides',
      description:
        'Follow quick guides and tutorials to get better results from the products you buy.',
    },
    {
      id: 'stories',
      title: 'Member Stories',
      description:
        'See real examples of how customers use these products for work, fitness, and travel.',
    },
  ];

  const ContainerTag = isEmbedded ? 'section' : 'main';
  const HeadingTag = isEmbedded ? 'h2' : 'h1';
  const containerClassName = isEmbedded
    ? 'mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8'
    : 'flex-1 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8';

  return (
    <ContainerTag className={containerClassName} aria-label={isEmbedded ? 'Community' : 'Community page'}>
      <section className="card-surface mb-10 rounded-3xl p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-800">Community</p>
        <HeadingTag
          className={`mt-2 ${isEmbedded ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl'} font-bold text-slate-900`}
        >
          Join Our Community
        </HeadingTag>
        <p className="mt-3 max-w-3xl text-base text-slate-600 sm:text-lg">
          Connect with people who care about quality products, productive workflows, and everyday
          consistency.
        </p>
      </section>

      <section className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        {features.map((feature) => (
          <article key={feature.id} className="card-surface card-hover rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-3 text-slate-600">{feature.description}</p>
            <button
              type="button"
              className="focus-ring mt-5 inline-flex items-center rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
            >
              Learn more -
            </button>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-[#0f172a] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-white shadow-xl shadow-slate-900/30 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-200">Membership</p>
        <h3 className="mt-2 text-3xl font-bold">Ready to join?</h3>
        <p className="mt-3 max-w-2xl text-slate-200">
          Be part of a growing network of enthusiasts, professionals, and everyday explorers.
        </p>
        <button
          type="button"
          className="focus-ring mt-6 inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
        >
          Get Started
        </button>
      </section>
    </ContainerTag>
  );
}

export default CommunityPage;
