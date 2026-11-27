import { cn } from '../../utils/classNames';

export default function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "w-full bg-surface border border-border text-text-main text-sm rounded-md px-3 py-2 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors placeholder:text-text-muted",
        className
      )}
      {...props}
    />
  );
}