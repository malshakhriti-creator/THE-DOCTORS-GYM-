import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  titleAr: string;
  value: string | number;
  goal?: string | number;
  unit?: string;
  icon: LucideIcon;
  progress?: number;
  color?: 'primary' | 'success' | 'warning' | 'destructive';
  onClick?: () => void;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  titleAr,
  value,
  goal,
  unit,
  icon: Icon,
  progress,
  color = 'primary',
  onClick
}) => {
  const colorClasses = {
    primary: 'text-primary bg-primary/10 shadow-sm',
    success: 'text-green-600 bg-green-50 shadow-sm',
    warning: 'text-orange-600 bg-orange-50 shadow-sm',
    destructive: 'text-red-600 bg-red-50 shadow-sm'
  };

  const progressColors = {
    primary: 'hsl(var(--primary))',
    success: 'hsl(var(--success))',
    warning: 'hsl(var(--warning))',
    destructive: 'hsl(var(--destructive))'
  };

  return (
    <Card 
      className={`wellness-card smooth-transition hover:shadow-elevated ${onClick ? 'cursor-pointer hover:scale-105 spring-transition' : ''}`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className={`p-3 rounded-2xl ${colorClasses[color]}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-foreground">
              {value}
              {unit && <span className="text-sm text-muted-foreground ml-1">{unit}</span>}
            </p>
            {goal && (
              <p className="text-xs text-muted-foreground">
                Goal: {goal}{unit}
              </p>
            )}
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <h3 className="font-medium text-sm text-foreground">{title}</h3>
          </div>
          <p className="text-xs text-muted-foreground">{titleAr}</p>
          
          {progress !== undefined && (
            <div className="mt-2">
              <Progress 
                value={progress} 
                className="h-2"
                style={{
                  '--progress-background': progressColors[color]
                } as React.CSSProperties}
              />
              <p className="text-xs text-muted-foreground mt-1">
                {progress.toFixed(0)}% complete
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;