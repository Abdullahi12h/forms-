import React from "react";
import { Button } from "@/components/ui/button";

interface ViewExpenseModalProps {
  record: any;
  isOpen: boolean;
  onClose: () => void;
}

const ViewExpenseModal: React.FC<ViewExpenseModalProps> = ({ record, isOpen, onClose }) => {
  if (!isOpen || !record) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-md w-[400px]">
        <h2 className="text-xl font-semibold mb-4">Expense Details</h2>
        <p><strong>Name:</strong> {record.name}</p>
        <p><strong>Amount:</strong> ${record.amount}</p>
        <p><strong>Date:</strong> {new Date(record.paidDate).toLocaleDateString()}</p>
        <div className="flex justify-end mt-4">
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
};

export default ViewExpenseModal;
