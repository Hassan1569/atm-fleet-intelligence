import { cn } from '../../utils/classNames';

export default function Card({ children, className, title, actions }) {
  return (
    <div className={cn("bg-surface border border-border rounded-lg shadow-sm", className)}>
      {(title || actions) && (
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          {title && <h3 className="font-heading font-semibold text-text-main">{title}</h3>}
          {actions && <div>{actions}</div>}
        </div>
      )}
      <div className="p-5">
        {children}
      </div>
    </div>
  );
}