import { cn } from '../../utils/classNames';

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  ...props 
}) {
  const baseStyle = "inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-brand text-white hover:bg-brand-dark focus:ring-brand",
    secondary: "bg-background text-text-main border border-border hover:bg-slate-100 focus:ring-border",
    danger: "bg-status-offline text-white hover:bg-red-600 focus:ring-red-500",
    ghost: "text-text-muted hover:text-text-main hover:bg-background focus:ring-border",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-2.5 text-base",
  };

  return (
    <button 
      className={cn(baseStyle, variants[variant], sizes[size], className)} 
      {...props}
    >
      {children}
    </button>
  );
}