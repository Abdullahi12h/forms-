import { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash2, Search, Filter, X, Eye, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function Teachers() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [form, setForm] = useState({
    name: "",
    subjects: "",
    address: "",
    phone: "",
    periods: "",
    section: "",
  });
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // View & Edit
  const [viewTeacher, setViewTeacher] = useState<any | null>(null);
  const [editTeacher, setEditTeacher] = useState<any | null>(null);

  // Fetch teachers
  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5100/read/teachers");
      setTeachers(res.data);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // Handle input
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Save
  const handleSave = async () => {
    if (!form.name || !form.subjects || !form.section) {
      alert("Please fill at least Name, Subject, and Section.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5100/create/teacher", form);
      const newTeacher = res.data || { ...form, _id: Date.now().toString() };
      setTeachers((prev) => [...prev, newTeacher]);

      setForm({
        name: "",
        subjects: "",
        address: "",
        phone: "",
        periods: "",
        section: "",
      });
      setIsOpen(false);
    } catch (error) {
      console.error("Error saving teacher:", error);
      alert("Failed to save teacher.");
    }
  };

  // Update
  const handleUpdate = async () => {
    if (!editTeacher) return;
    try {
      await axios.put(
        `http://localhost:5100/update/teacher/${editTeacher._id}`,
        editTeacher
      );
      fetchTeachers();
      setEditTeacher(null);
    } catch (error) {
      console.error("Error updating teacher:", error);
    }
  };

  // Delete
  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this teacher?")) return;
    try {
      await axios.delete(`http://localhost:5100/delete/teacher/${id}`);
      setTeachers((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Error deleting teacher:", error);
      alert("Failed to delete teacher.");
    }
  };

  // Filtered list (search ka shaqeeyo dhammaan field-yada)
  const filteredTeachers = teachers.filter((t) => {
    if (!search.trim()) return true;
    return Object.values(t).some((field) =>
      String(field || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Teachers Management</h1>
          <p className="text-muted-foreground">
            Manage teaching staff profiles and assignments
          </p>
        </div>
        <Button
          className="bg-primaryColor hover:opacity-90 flex items-center px-4 py-2 rounded-lg shadow-sm"
          onClick={() => setIsOpen(true)}
        >
          <Plus className="w-4 h-4 mr-2" /> Add Teacher
        </Button>
      </div>

      {/* Add Teacher Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-40">
          <Card className="w-full max-w-lg shadow-2xl rounded-2xl relative animate-in fade-in duration-300">
            <CardHeader className="pb-2 border-b">
              <CardTitle className="text-center text-2xl font-bold text-primaryColor">
                Add Teacher
              </CardTitle>
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
              >
                <X className="w-6 h-6" />
              </button>
            </CardHeader>

            <CardContent className="pt-6">
              <form className="space-y-5">
                <div>
                  <Label className="block text-sm font-medium mb-1">Name</Label>
                  <Input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter teacher name"
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <Label className="block text-sm font-medium mb-1">Subjects</Label>
                  <Input
                    name="subjects"
                    value={form.subjects}
                    onChange={handleChange}
                    placeholder="E.g. Math, Physics"
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <Label className="block text-sm font-medium mb-1">Address</Label>
                  <Input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Enter address"
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <Label className="block text-sm font-medium mb-1">Phone</Label>
                  <Input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="block text-sm font-medium mb-1">Periods</Label>
                    <Input
                      name="periods"
                      value={form.periods}
                      onChange={handleChange}
                      placeholder="e.g. 5"
                      className="rounded-xl"
                    />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium mb-1">Section</Label>
                    <Input
                      name="section"
                      value={form.section}
                      onChange={handleChange}
                      placeholder="A / B / C"
                      className="rounded-xl"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    className="rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:opacity-90 shadow-md"
                    onClick={handleSave}
                  >
                    Save Teacher
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Search */}
      <Card>
        <CardContent className="p-6 flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by any field..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </Button>
        </CardContent>
      </Card>

      {/* Teachers List */}
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Showing {filteredTeachers.length} teachers
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTeachers.map((t) => (
            <Card
              key={t._id}
              className="shadow-md hover:shadow-lg transition rounded-xl"
            >
              <CardContent className="p-5 space-y-2">
                <h2 className="text-lg font-semibold text-primaryColor">{t.name}</h2>
                <p className="text-sm text-muted-foreground">
                  Subject: {t.subjects}
                </p>
                <p className="text-sm text-muted-foreground">Address: {t.address}</p>
                <p className="text-sm">Phone: {t.phone}</p>
                <div className="flex justify-between text-sm mt-2 gap-2">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    Periods: {t.periods}
                  </span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                    Section: {t.section}
                  </span>
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => setViewTeacher(t)}
                    className="flex items-center space-x-1 px-3 py-2 text-primaryColor hover:bg-orange-50 rounded-lg transition-colors border border-primaryColor"
                  >
                    <Eye className="w-4 h-4" />
                    <span className="text-sm">View</span>
                  </button>
                  <button
                    onClick={() => setEditTeacher({ ...t })}
                    className="flex items-center space-x-1 px-3 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-green-200"
                  >
                    <Edit className="w-4 h-4" />
                    <span className="text-sm">Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(t._id)}
                    className="flex items-center space-x-1 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="text-sm">Delete</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* View Modal */}
      {viewTeacher && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <Card className="w-full max-w-md p-6 relative">
            <button
              onClick={() => setViewTeacher(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold mb-4">Teacher Details</h2>
            <p>
              <strong>Name:</strong> {viewTeacher.name}
            </p>
            <p>
              <strong>Subject:</strong> {viewTeacher.subjects}
            </p>
            <p>
              <strong>Address:</strong> {viewTeacher.address}
            </p>
            <p>
              <strong>Phone:</strong> {viewTeacher.phone}
            </p>
            <p>
              <strong>Periods:</strong> {viewTeacher.periods}
            </p>
            <p>
              <strong>Section:</strong> {viewTeacher.section}
            </p>
          </Card>
        </div>
      )}

      {/* Edit Modal */}
      {editTeacher && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <Card className="w-full max-w-md p-6 relative">
            <button
              onClick={() => setEditTeacher(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold mb-4">Edit Teacher</h2>
            <form className="space-y-3">
              <Input
                value={editTeacher.name}
                onChange={(e) =>
                  setEditTeacher({ ...editTeacher, name: e.target.value })
                }
                placeholder="Name"
              />
              <Input
                value={editTeacher.subjects}
                onChange={(e) =>
                  setEditTeacher({ ...editTeacher, subjects: e.target.value })
                }
                placeholder="Subjects"
              />
              <Input
                value={editTeacher.address}
                onChange={(e) =>
                  setEditTeacher({ ...editTeacher, address: e.target.value })
                }
                placeholder="Address"
              />
              <Input
                value={editTeacher.phone}
                onChange={(e) =>
                  setEditTeacher({ ...editTeacher, phone: e.target.value })
                }
                placeholder="Phone"
              />
              <Input
                value={editTeacher.periods}
                onChange={(e) =>
                  setEditTeacher({ ...editTeacher, periods: e.target.value })
                }
                placeholder="Periods"
              />
              <Input
                value={editTeacher.section}
                onChange={(e) =>
                  setEditTeacher({ ...editTeacher, section: e.target.value })
                }
                placeholder="Section"
              />
              <div className="flex justify-end gap-2 mt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditTeacher(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  className="bg-gradient-to-r from-orange-500 to-pink-500 text-white"
                  onClick={handleUpdate}
                >
                  Update Teacher
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
