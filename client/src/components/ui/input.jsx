import { cn } from '../../lib/utils.js';

function Input({ className, type = 'text', ...props }) {
  return (
    <input
      type={type}
      className={cn(
        'focus-ring flex h-10 w-full rounded-xl border border-[#d6c6aa] bg-white px-3 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
