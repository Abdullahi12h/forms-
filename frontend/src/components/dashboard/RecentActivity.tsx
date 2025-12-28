import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockRecentActivity } from '@/data/mockData';
import { DollarSign, UserPlus, GraduationCap, Bell } from 'lucide-react';

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'payment':
      return <DollarSign className="w-4 h-4" />;
    case 'admission':
      return <UserPlus className="w-4 h-4" />;
    case 'teacher':
      return <GraduationCap className="w-4 h-4" />;
    case 'notice':
      return <Bell className="w-4 h-4" />;
    default:
      return <Bell className="w-4 h-4" />;
  }
};

const getActivityColor = (type: string) => {
  switch (type) {
    case 'payment':
      return 'text-success bg-success/10';
    case 'admission':
      return 'text-primary bg-primary/10';
    case 'teacher':
      return 'text-accent-coral bg-accent-coral/10';
    case 'notice':
      return 'text-secondary bg-secondary/10';
    default:
      return 'text-muted-foreground bg-muted';
  }
};

const formatTimeAgo = (timestamp: string) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
};

export default function RecentActivity() {
  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="text-lg font-heading text-foreground">
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockRecentActivity.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/30 transition-colors">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
              {getActivityIcon(activity.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">
                {activity.description}
              </p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs text-muted-foreground">
                  {formatTimeAgo(activity.timestamp)}
                </span>
                {activity.amount && (
                  <Badge variant="secondary" className="text-xs">
                    ${activity.amount}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        ))}
        
        <div className="pt-2 border-t">
          <button className="text-sm text-primary hover:text-primary/80 font-medium">
            View all activities →
          </button>
        </div>
      </CardContent>
    </Card>
  );
}