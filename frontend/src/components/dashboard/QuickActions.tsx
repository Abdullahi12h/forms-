import { Plus, Send, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const quickActions = [
  {
    title: ' Student',
    // description: 'Enroll a new student',
    icon: UserPlus,
    color: 'bg-gradient-mint',
    action: () => console.log('Add student')
  },
  {
    title: 'Fee ',
    // description: 'Send payment reminders',
    icon: Send,
    color: 'bg-gradient-coral',
    action: () => console.log('Send fee notice')
  },
  {
    title: 'Teacher',
    // description: 'Register new staff',
    icon: Plus,
    color: 'bg-gradient-primary',
    action: () => console.log('Add teacher')
  }
];

export default function QuickActions() {
  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="text-lg font-heading text-foreground">
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2 border-2 hover:scale-105 transition-all duration-200 group"
              onClick={action.action}
            >
              <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center shadow-lg group-hover:animate-bounce-gentle`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-center">
                <p className=" text-sm">{action.title}</p>
                {/* <p className="text-xs text-muted-foreground">{action.description}</p> */}
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}