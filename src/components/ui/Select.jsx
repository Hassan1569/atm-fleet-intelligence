import { cn } from '../../utils/classNames';

export default function Select({ className, children, ...props }) {
  return (
    <select
      className={cn(
        "w-full bg-surface border border-border text-text-main text-sm rounded-md px-3 py-2 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors appearance-none",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}