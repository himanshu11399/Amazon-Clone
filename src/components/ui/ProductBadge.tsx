import { cn } from '@/lib/utils';

interface BadgeProps {
  variant: 'bestseller' | 'amazonchoice' | 'deal' | 'discount';
  className?: string;
  children?: React.ReactNode;
}

export function ProductBadge({ variant, className, children }: BadgeProps) {
  const variants = {
    bestseller: 'bg-amazon-orange text-foreground',
    amazonchoice: 'bg-amazon-navy text-primary-foreground',
    deal: 'bg-destructive text-destructive-foreground',
    discount: 'bg-destructive text-destructive-foreground',
  };

  const labels = {
    bestseller: '#1 Best Seller',
    amazonchoice: "Amazon's Choice",
    deal: 'Deal',
    discount: children,
  };

  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 text-xs font-bold rounded',
      variants[variant],
      className
    )}>
      {labels[variant]}
    </span>
  );
}
