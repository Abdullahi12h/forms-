import { useState } from 'react';
import { FileText, Download,  Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';




export default function Reports() {
  const [selectedDateRange, setSelectedDateRange] = useState('monthly');

  

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-foreground">
            Reports & Analytics
          </h1>
          <p className="text-muted-foreground">
            Generate comprehensive reports and track school performance
          </p>
        </div>
        
        
      </div>
    <div>
      <h1>waa report page</h1>
    </div>



      
    </div>
  );
}