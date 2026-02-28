function NavButton({ item, isActive, onClick, className }) {
  const getNavItemClassName = (itemId, active) => {
    if (active) {
      return itemId === 'signup'
        ? 'border border-slate-900 bg-slate-900 text-white shadow-md shadow-slate-900/20'
        : 'border border-teal-700 bg-teal-700 text-white shadow-md shadow-teal-900/20';
    }

    if (itemId === 'signup') {
      return 'border border-slate-300 bg-white text-slate-900 hover:border-slate-900 hover:bg-slate-900 hover:text-white';
    }

    return 'border border-transparent bg-white/60 text-slate-700 hover:border-[#d6c6aa] hover:bg-white';
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`focus-ring inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition ${getNavItemClassName(item.id, isActive)} ${className || ''}`}
      aria-label={`Navigate to ${item.label}`}
    >
      {item.label}
    </button>
  );
}

export default NavButton;
