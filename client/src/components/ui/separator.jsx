import * as React from 'react';

const Separator = React.forwardRef(
  ({ className, orientation = 'horizontal', decorative = true, ...props }, ref) => (
    <div
      ref={ref}
      role={decorative ? 'presentation' : 'separator'}
      aria-orientation={orientation}
      className={`${orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px'} bg-slate-200 ${
        className || ''
      }`}
      {...props}
    />
  ),
);

Separator.displayName = 'Separator';

export { Separator };
