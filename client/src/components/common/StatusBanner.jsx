function StatusBanner({ tone = 'info', children }) {
  if (!children) {
    return null;
  }

  const toneConfig = {
    warning: {
      icon: '!',
      classes: 'border-amber-300 bg-amber-50 text-amber-800',
    },
    error: {
      icon: 'x',
      classes: 'border-rose-300 bg-rose-50 text-rose-800',
    },
    success: {
      icon: 'ok',
      classes: 'border-emerald-300 bg-emerald-50 text-emerald-800',
    },
    info: {
      icon: 'i',
      classes: 'border-sky-300 bg-sky-50 text-sky-800',
    },
  };
  const selectedTone = toneConfig[tone] ?? toneConfig.info;

  return (
    <div
      className={`mb-4 flex items-start gap-2 rounded-xl border px-4 py-3 text-sm sm:text-[0.95rem] ${selectedTone.classes}`}
      role="status"
    >
      <span className="mt-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-current px-1 text-[0.68rem] font-bold uppercase">
        {selectedTone.icon}
      </span>
      <span>{children}</span>
    </div>
  );
}

export default StatusBanner;
