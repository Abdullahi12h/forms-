import { X, User, BookOpen, DollarSign, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const ViewFeeModal = ({ record, isOpen, onClose }) => {
  if (!isOpen || !record) return null;

  const details = [
    { icon: User, label: "Student", value: record.name?.name },
    { icon: BookOpen, label: "Section", value: record.section },
    { icon: DollarSign, label: "Amount", value: `$${record.amount}` },
    { icon: Calendar, label: "Month", value: record.month },
    { icon: Clock, label: "Paid Date", value: new Date(record.paidDate).toLocaleDateString() },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Fee Details</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content - 2 Column Grid */}
        <div className="flex-1 p-4 overflow-auto">
          <div className="grid grid-cols-2 gap-3">
            {details.map((item, index) => (
              <div key={index} className="p-3 border rounded-lg bg-gray-50">
                <div className="flex items-center space-x-2 mb-1">
                  <item.icon className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-600">{item.label}</span>
                </div>
                <p className="text-base font-semibold text-gray-900">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer - Fixed */}
        <div className="p-4 border-t bg-white">
          <div className="flex justify-end">
            <Button onClick={onClose} className="bg-gradient-coral">
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewFeeModal;