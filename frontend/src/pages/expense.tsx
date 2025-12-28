import { useEffect, useState } from "react";
import { Search, Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";
import * as XLSX from "xlsx"; // Excel export
import { toast } from "react-toastify";

export default function Expenses() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expenses, setExpenses] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const [form, setForm] = useState({
    name: "",
    amount: "",
    paidDate: "" // Optionally you can add a date picker for this
  });

  // Fetch expenses
  const handleReadExpenses = () => {
    axios.get("http://localhost:5100/read/expense")
      .then(res => setExpenses(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    handleReadExpenses();
  }, []);

  // Submit expense (Create or Update)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      amount: Number(form.amount),
      paidDate: form.paidDate || new Date().toISOString()
    };

    if (editingExpense) {
      axios.put(`http://localhost:5100/update/expense/${editingExpense._id}`, payload)
        .then(() => {
          handleReadExpenses();
          resetForm();
          toast.success("Expense updated!");
        })
        .catch(err => console.error(err));
    } else {
      axios.post("http://localhost:5100/create/expense", payload)
        .then(() => {
          handleReadExpenses();
          resetForm();
          toast.success("Expense added!");
        })
        .catch(err => console.error(err));
    }
  };

  // Reset form
  const resetForm = () => {
    setForm({ name: "", amount: "", paidDate: "" });
    setEditingExpense(null);
    setShowForm(false);
  };

  // Actions
  const handleEdit = (record) => {
    setEditingExpense(record);
    setForm({
      name: record.name,
      amount: record.amount.toString(),
      paidDate: record.paidDate || ""
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      axios.delete(`http://localhost:5100/delete/expense/${id}`)
        .then(() => handleReadExpenses())
        .catch(err => console.error(err));
    }
  };

  // Filtered records
  const filteredRecords = expenses.filter(exp => 
    exp.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Export to Excel
  const exportToExcel = () => {
    const data = filteredRecords.map(exp => ({
      Name: exp.name,
      Amount: exp.amount,
      PaidDate: exp.paidDate ? new Date(exp.paidDate).toLocaleDateString() : "-"
    }));
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Expenses");
    XLSX.writeFile(workbook, "expenses.xlsx");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Expense Management</h1>
          <p className="text-muted-foreground">Track and manage school expenses</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowForm(true)} className="bg-primaryColor hover:opacity-90 flex items-center">
            <Plus className="w-4 h-4 mr-2" /> New Expense
          </Button>
          <Button onClick={exportToExcel} className="bg-green-600 hover:opacity-90 flex items-center text-white">
            Export Excel
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4 flex gap-4">
          <div className="relative flex-1">
            <Input
              placeholder="Search by expense name..."
              className="pl-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Expense Table */}
      <div>
        <p className="text-sm text-muted-foreground mb-4">Showing {filteredRecords.length} expense records</p>

        {/* Table header */}
        <div className="flex justify-between items-center p-4 border-b font-semibold bg-slate-100 text-sm rounded-t-lg">
          <div className="w-1/4">Expense Name</div>
          <div className="w-1/4">Amount</div>
          <div className="w-1/4">Paid Date</div>
          <div className="w-1/4 text-center">Actions</div>
        </div>

        {/* Table rows */}
        {filteredRecords.length > 0 ? (
          filteredRecords.map(record => (
            <div key={record._id} className="flex justify-between items-center p-4 border-b text-sm hover:bg-slate-50 transition-colors">
              <div className="w-1/4 font-medium">{record.name}</div>
              <div className="w-1/4 font-bold pl-2 text-green-600">${record.amount}</div>
              <div className="w-1/4 text-gray-600">{record.paidDate ? new Date(record.paidDate).toLocaleDateString() : "-"}</div>
              <div className="w-1/4 flex justify-center space-x-2">
                <Button variant="outline" onClick={() => handleEdit(record)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="outline" onClick={() => handleDelete(record._id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center p-8 text-muted-foreground border-b rounded-b-lg">
            <div className="text-lg">💸</div>
            <p>No expense records found</p>
          </div>
        )}
      </div>

      {/* Expense Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <form className="bg-white p-6 rounded-lg shadow-md space-y-4 w-[400px]" onSubmit={handleSubmit}>
            <h2 className="text-xl font-semibold">{editingExpense ? 'Edit Expense' : 'New Expense'}</h2>
            <Input
              placeholder="Expense Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <Input
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              required
            />
            {/* Optional: Paid Date input */}
            <Input
              type="date"
              value={form.paidDate ? new Date(form.paidDate).toISOString().split("T")[0] : ""}
              onChange={(e) => setForm({ ...form, paidDate: e.target.value })}
            />
            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>
              <Button type="submit" className="bg-gradient-coral text-white">{editingExpense ? 'Update' : 'Save'}</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
