import { cn } from '../../lib/utils.js';

function PageShell({ children, as: ContainerTag = 'main', className }) {
  return (
    <ContainerTag
      className={cn(
        'mx-auto w-full max-w-7xl flex-1 px-4 pb-14 pt-8 sm:px-6 lg:px-8',
        className,
      )}
    >
      {children}
    </ContainerTag>
  );
}

export default PageShell;
