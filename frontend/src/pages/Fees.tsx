import { useEffect, useState } from "react";
import { Search, Plus, FileDown, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";
import ViewFeeModal from "../components/viewFee"; // Import the modal
import { ToastContainer, toast } from "react-toastify";


export default function Fees() {
  const [searchQuery, setSearchQuery] = useState("");
  const [fee, setFee] = useState<any[]>([]);
  const [classes, setClasses] = useState("all");
  const [students, setStudents] = useState<any[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingFee, setEditingFee] = useState(null);
  const [viewingFee, setViewingFee] = useState(null); // Add state for viewing
  const [isViewModalOpen, setIsViewModalOpen] = useState(false); // Modal visibility

  const [formka, setFormkafee] = useState({
    nameId: "",
    amount: "",
    month: "",
    sectionId: ""
  });

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  // Fetch fees
  const handleReadFee = () => {
    axios.get("http://localhost:5100/read/fee")
      .then(res => setFee(res.data))
      .catch(err => console.error(err));
  };

  // Fetch students
  const handleReadStudents = () => {
    axios.get("http://localhost:5100/read/student")
      .then(res => {
        setStudents(res.data);
        setFilteredStudents(res.data);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    handleReadFee();
    handleReadStudents();
  }, []);

  // Update filtered students when class changes
  useEffect(() => {
    if (classes === "all") {
      setFilteredStudents(students);
    } else {
      const filtered = students.filter(s => s.sections === classes);
      setFilteredStudents(filtered);
    }
  }, [classes, students]);

  // Filter fees
  const filteredRecords = fee.filter(record => {
    const search =
      (record.name?.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (record.month || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = classes === "all" || record.section === classes;
    return search && matchesClass;
  });

  // Handle student selection
  const handleStudentSelect = (studentId) => {
    const selectedStudent = students.find(s => s._id === studentId);
    setFormkafee({
      ...formka,
      nameId: studentId,
      sectionId: selectedStudent?.section?._id || selectedStudent?.sections || ""
    });
  };

  // Submit fee (Create or Update)
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const payload = {
      nameId: formka.nameId,
      amount: Number(formka.amount),
      month: formka.month,
      sectionId: formka.sectionId
    };
    
    if (editingFee) {
      axios.put(`http://localhost:5100/update/fee/${editingFee._id}`, payload)
        .then(() => {
          handleReadFee();
          resetForm();
          toast.success("student Added!");

        })
        .catch(err => console.error(err));
    } else {
      axios.post("http://localhost:5100/create/fee", payload)
        .then(() => {
          handleReadFee();
          resetForm();
          toast.success("student Added!");
          
        })
        .catch(err => console.error(err));
    }
  };

  // Reset form
  const resetForm = () => {
    setFormkafee({ nameId: "", amount: "", month: "", sectionId: "" });
    setEditingFee(null);
    setShowForm(false);
  };

  // Action handlers - UPDATED
  const handleView = (record) => {
    setViewingFee(record);
    setIsViewModalOpen(true);
  };

  const handleEdit = (record) => {
    setEditingFee(record);
    setFormkafee({
      nameId: record.name?._id,
      amount: record.amount.toString(),
      month: record.month,
      sectionId: record.section
    });
    setShowForm(true);
  };

  const handleDelete = (feeId) => {
    if (window.confirm("Are you sure you want to delete this fee record?")) {
      axios.delete(`http://localhost:5100/delete/fee/${feeId}`)
        .then(() => {
          handleReadFee();
        })
        .catch(err => console.error(err));
    }
  };

  // Close view modal
  const closeViewModal = () => {
    setIsViewModalOpen(false);
    setViewingFee(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Fee Management</h1>
          <p className="text-muted-foreground">
            Track payments, send reminders, and manage school fees
          </p>
        </div>
        <div className="flex space-x-2">
          <Button className="bg-primaryColor hover:opacity-90" onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4 mr-2" /> New Invoice
          </Button>
       
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 flex gap-4">
          <select
            value={classes}
            onChange={(e) => setClasses(e.target.value)}
            className="h-10 px-3 border rounded-md"
          >
            <option value="all">All Classes</option>
            {[...new Set(students.map(s => s.sections))].map((cls, idx) => (
              <option key={idx} value={cls}>{cls}</option>
            ))}
          </select>

          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by student, month..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Fee Records Table */}
      <div>
        <p className="text-sm text-muted-foreground mb-4">Showing {filteredRecords.length} fee records</p>
        
        {/* Header row */}
        <div className="flex justify-between items-center p-4 border-b font-semibold bg-slate-100 text-sm rounded-t-lg">
          <div className="w-1/5">Student Name</div>
          <div className="w-1/5">Section</div>
          <div className="w-1/5">Amount</div>
          <div className="w-1/5">Month</div>
          <div className="w-1/5 text-center">Actions</div>
        </div>

        {/* Data rows */}
        {filteredRecords.length > 0 ? (
          filteredRecords.map(record => (
            <div key={record._id} className="flex justify-between items-center p-4 border-b text-sm hover:bg-slate-50 transition-colors">
              <div className="w-1/5 font-medium text-gray-900">{record.name?.name}</div>
              
              <div className="w-1/5">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {record.section}
                </span>
              </div>
              
              <div className="w-1/5 font-bold text-green-600">
                ${record.amount}
              </div>
              
              <div className="w-1/5 text-gray-600 font-medium">
                {record.month}
              </div>
              
              <div className="w-1/5 flex justify-center space-x-3">
                {/* View Button */}
                <button 
                  onClick={() => handleView(record)}
                  className="flex items-center space-x-1 px-3 py-2 text-primaryColor hover:bg-orange-50 rounded-lg transition-colors border border-primaryColor"
                >
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">View</span>
                </button>
                
                {/* Edit Button */}
                <button 
                  onClick={() => handleEdit(record)}
                  className="flex items-center space-x-1 px-3 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-green-200"
                >
                  <Edit className="w-4 h-4" />
                  <span className="text-sm">Edit</span>
                </button>
                
                {/* Delete Button */}
                <button 
                  onClick={() => handleDelete(record._id)}
                  className="flex items-center space-x-1 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="text-sm">Delete</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center p-8 text-muted-foreground border-b rounded-b-lg">
            <div className="text-lg">📝</div>
            <p>No fee records found</p>
          </div>
        )}
      </div>

      {/* Invoice Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <form className="bg-white p-6 rounded-lg shadow-md space-y-4 w-[400px]" onSubmit={handleSubmit}>
            <h2 className="text-xl font-semibold">
              {editingFee ? 'Edit Invoice' : 'Create Invoice'}
            </h2>

            {/* Student Selection */}
            <select
              value={formka.nameId}
              onChange={(e) => handleStudentSelect(e.target.value)}
              className="border px-3 py-2 rounded w-full"
              required
            >
              <option value="">Select Student</option>
              {filteredStudents.map(s => (
                <option key={s._id} value={s._id}>
                  {s.name} - {s.sections}
                </option>
              ))}
            </select>

            {/* Month Selection */}
            <select
              value={formka.month}
              onChange={(e) => setFormkafee({ ...formka, month: e.target.value })}
              className="border px-3 py-2 rounded w-full"
              required
            >
              <option value="">Select Month</option>
              {months.map(m => <option key={m} value={m}>{m}</option>)}
            </select>

            {/* Amount Input */}
            <Input
              type="number"
              placeholder="Enter Amount"
              value={formka.amount}
              onChange={(e) => setFormkafee({ ...formka, amount: e.target.value })}
              required
              className="w-full"
            />

            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={resetForm}>
                Cancel
              </Button>
              <Button type="submit" className="bg-gradient-coral text-white">
                {editingFee ? 'Update Invoice' : 'Save Invoice'}
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* View Fee Modal */}
      <ViewFeeModal 
        record={viewingFee} 
        isOpen={isViewModalOpen} 
        onClose={closeViewModal} 
      />
    </div>
  );
}