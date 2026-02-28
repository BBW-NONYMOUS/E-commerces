import PageShell from '../components/layout/PageShell.jsx';

const BLOG_POSTS = [
  {
    id: 'productivity-setup',
    title: 'How to Build a Productivity-First Desk Setup',
    excerpt:
      'A practical guide to choosing the right desk, chair, and accessories for long focus sessions.',
    category: 'Work',
  },
  {
    id: 'travel-gear',
    title: 'Travel Gear Essentials for Hybrid Professionals',
    excerpt:
      'What to pack for airport-to-office days without adding weight or unnecessary clutter.',
    category: 'Travel',
  },
  {
    id: 'daily-fitness',
    title: 'Simple Daily Fitness Routine With Compact Equipment',
    excerpt:
      'Use small-space friendly tools to keep energy and posture strong during busy work weeks.',
    category: 'Fitness',
  },
];

function BlogPage() {
  return (
    <PageShell>
      <section className="mt-2">
        <div className="card-surface mb-6 rounded-3xl p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-800">Blog</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Tips, guides, and product insights
          </h2>
          <p className="mt-3 max-w-3xl text-base text-slate-600">
            Share educational content here to build trust and help users choose the best products.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="card-surface card-hover rounded-2xl p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal-700">
                {post.category}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">{post.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              <button
                type="button"
                className="focus-ring mt-4 inline-flex rounded-lg border border-[#d6c6aa] bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Read more
              </button>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export default BlogPage;
