import { cn } from '../../lib/utils.js';

const variantClasses = {
  default: 'border border-teal-700 bg-teal-700 text-white hover:bg-teal-800',
  outline: 'border border-[#d6c6aa] bg-white text-slate-900 hover:bg-slate-100',
};

const sizeClasses = {
  default: 'h-10 px-4 py-2 text-sm',
  icon: 'h-10 px-3',
};

function Button({
  className,
  variant = 'default',
  size = 'default',
  type = 'button',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'focus-ring inline-flex items-center justify-center rounded-xl font-semibold transition disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant] ?? variantClasses.default,
        sizeClasses[size] ?? sizeClasses.default,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export { Button };
