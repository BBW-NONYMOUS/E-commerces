import { cn } from '../../lib/utils.js';

function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[#d6c6aa] bg-[#fff9ef]/85 text-slate-900 shadow-lg shadow-slate-900/10',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function CardContent({ className, children, ...props }) {
  return (
    <div className={cn('p-6', className)} {...props}>
      {children}
    </div>
  );
}

export { Card, CardContent };
