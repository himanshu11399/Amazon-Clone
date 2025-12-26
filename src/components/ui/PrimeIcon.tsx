import { cn } from '@/lib/utils';

interface PrimeIconProps {
  className?: string;
}

export function PrimeIcon({ className }: PrimeIconProps) {
  return (
    <span className={cn(
      'inline-flex items-center text-xs font-bold',
      className
    )}>
      <span className="text-accent">prime</span>
    </span>
  );
}
