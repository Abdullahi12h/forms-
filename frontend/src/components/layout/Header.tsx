import { useEffect, useState } from 'react';
import { Search, Bell, User, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
 
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import axios from 'axios';

interface HeaderProps {
  title: string;
  subtitle?: string;
  sidebarCollapsed: boolean;
}

export default function Header({ title,  sidebarCollapsed }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [students,setStudents]=useState([])
  const getAdmin = localStorage.getItem("Admin")

   function handleRead() {
    axios.get("http://localhost:5000/read/student").then((res) => {
      setStudents(res.data);
    });
  }

  useEffect(() => {
    handleRead();
  }, []);
   const filteredStudents = students.filter(student=>{
     student.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.sections?.toLowerCase().includes(searchQuery.toLowerCase());

  })
  return (
    <header
      className={cn(
        "fixed top-0 right-0 z-30 h-16 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300",
        sidebarCollapsed ? "left-16" : "left-64"
      )}
    >
      <div className="flex items-center justify-between h-full px-6">
        {/* Page Title */}
        <div className="flex-1">
          <h1 className="font-heading font-semibold text-xl text-foreground text-primaryColor">
            {title}
          </h1>
         
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search students, teachers, fees..."
              className="pl-10 bg-muted/30 border-muted focus:bg-background"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center space-x-2 px-3 py-2 hover:bg-muted/50"
              >
                <div className="w-8 h-8 bg-primaryColor rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-sm font-bold">{JSON.parse(getAdmin).data?.Admin.name}</p>
                  <p className="text-xs text-muted-foreground">School Administrator</p>
                </div>
              </Button>
            </DropdownMenuTrigger>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}