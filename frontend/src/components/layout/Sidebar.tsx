import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  BookOpen,
  Users,
  DollarSign,
  GraduationCap,
  FileText,
  Bell,
  Settings,
  LogOut,
  Menu,
  ChevronLeft,
  Home,
  CreditCard,
   Clock,
   UserCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const menuItems = [
  { title: 'Dashboard', url: '/Dashboard', icon: Home, color: 'text-primary' },
  { title: 'Students', url: '/students', icon: Users, color: 'text-accent-mint' },
  { title: 'Fees', url: '/fees', icon: DollarSign, color: 'text-secondary' },
  { title: 'Teachers', url: '/teachers', icon: GraduationCap, color: 'text-accent-coral' },
  { title: 'Reports', url: '/reports', icon: FileText, color: 'text-primary' },
  { title: 'Expense', url: '/expenses', icon: CreditCard, color: 'text-primary' },
  { title: 'Periods', url: '/periods', icon: Clock, color: 'text-accent-mint' },
  { title: 'Attendence', url: '/attendence', icon: UserCheck, color: 'text-muted-foreground' },

  { title: 'AttendanceReport', url: '/attendance-report', icon: UserCheck, color: 'text-muted-foreground' },
];

export default function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-secondaryColor  border-r border-border transition-all duration-300 ease-in-out shadow-card",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primaryColor rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-heading font-semibold text-lg text-foreground">
                KidsSchool
              </h1>
              <p className="text-xs text-muted-foreground">Management</p>
            </div>
          </div>
        )}
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleCollapse}
          className="p-1.5 h-auto hover:bg-muted text-textColor"
        >
          {collapsed ? (
            <Menu className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="p-2 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.title}
            to={item.url}
            className={({ isActive }) =>
              cn(
                "flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                "hover:bg-primaryColor/30 focus:outline-none focus:ring-2 focus:ring-primaryColor",
                isActive
                  ? "bg-white text-primaryColor border border-primary/20 shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
                collapsed && "justify-center px-2"
              )
            }
          >
            <item.icon className={cn("w-5 h-5 flex-shrink-0 text-primaryColor")} />
            {!collapsed && (
              <span className="font-medium text-textColor">{item.title}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 px-2">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start text-muted-foreground  hover:text-foreground hover:bg-muted/50",
            collapsed && "justify-center px-2"
          )}
        >
          <LogOut className="w-5 h-5 text-primaryColor" />
          {!collapsed && <span className="ml-3">Logout</span>}
        </Button>
      </div>
    </aside>
  );
}