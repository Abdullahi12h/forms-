import { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    label: string;
  };
  gradient: 'primary' | 'mint' | 'coral' | 'secondary';
  className?: string;
}

const gradientClasses = {
  primary: 'bg-gradient-primary',
  mint: 'bg-gradient-mint',
  coral: 'bg-gradient-coral',
  secondary: 'bg-gradient-to-br from-secondary to-warning'
};

export default function StatsCard({ 
  title, 
  value, 
  icon, 
  trend, 
  gradient, 
  className 
}: StatsCardProps) {
  return (
    <Card className={cn("relative overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300", className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground mb-1">
              {title}
            </p>
            <p className="text-3xl font-bold font-heading text-foreground text-primaryColor">
              {typeof value === 'number' ? value.toLocaleString() : value}
            </p>
            {trend && (
              <div className="flex items-center mt-2">
                <span className={cn(
                  "text-xs font-medium px-2 py-1 rounded-full",
                  trend.value >= 0 
                    ? "bg-success/10 text-success" 
                    : "bg-destructive/10 text-destructive"
                )}>
                  {trend.value >= 0 ? '+' : ''}{trend.value}%
                </span>
                <span className="text-xs text-muted-foreground ml-2">
                  {trend.label}
                </span>
              </div>
            )}
          </div>
          
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg",
            gradientClasses[gradient]
          )}>
            {icon}
          </div>
        </div>
        
        {/* Decorative gradient overlay */}
        <div className={cn(
          "absolute top-0 right-0 w-32 h-32 opacity-5 rounded-full -translate-y-8 translate-x-8",
          gradientClasses[gradient]
        )} />
      </CardContent>
    </Card>
  );
}