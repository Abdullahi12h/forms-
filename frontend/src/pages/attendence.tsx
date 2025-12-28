// Attendance.tsx
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Attendance() {
  const [students, setStudents] = useState<any[]>([]);
  const [filterClass, setFilterClass] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [attendance, setAttendance] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Fetch all students once
  useEffect(() => {
    axios
      .get("http://localhost:5100/read/student")
      .then((res) => setStudents(res.data))
      .catch((err) => console.error("Error fetching students:", err));
  }, []);

  // Filter students by selected class
  const filteredStudents =
    filterClass === "all"
      ? students
      : filterClass
      ? students.filter(
          (s) =>
            s.sections.toLowerCase().replace(/\s/g, "") ===
            filterClass.toLowerCase().replace(/\s/g, "")
        )
      : [];

  // ✅ Mark all filtered students as Present by default
  useEffect(() => {
    if (filterClass && filteredStudents.length > 0) {
      const initialAttendance: Record<string, boolean> = {};
      filteredStudents.forEach((s) => {
        initialAttendance[s._id] = true; // default Present
      });
      setAttendance(initialAttendance);
    }
  }, [filterClass, students]);

  // Toggle attendance
  const handleToggle = (id: string) => {
    setAttendance((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Save attendance
  const handleSubmit = async () => {
    if (!filterClass) {
      alert("⚠️ Please select a class first");
      return;
    }

    const today = new Date().toISOString().split("T")[0];
    if (date < today) {
      alert("❌ You cannot mark attendance for past dates");
      return;
    }

    setLoading(true);
    try {
      const requests = filteredStudents.map((student) => {
        const status = attendance[student._id] ? "Present" : "Absent";
        return axios
          .post("http://localhost:5100/attendance", {
            studentId: student._id,
            date,
            status,
          })
          .then((res) => res.data)
          .catch((err) => {
            if (err.response?.status === 400)
              return { message: "Already marked" };
            return null;
          });
      });

      const results = await Promise.all(requests);
      const saved = results.filter((r) => r && !r.message).length;
      const skipped = results.filter((r) => r?.message === "Already marked")
        .length;

      alert(
        `✅ Attendance saved for ${saved} students.\n⚠️ Skipped ${skipped} (already marked)`
      );

      navigate(`/attendance-report?class=${filterClass}&date=${date}`);
    } catch (err) {
      console.error("Error saving attendance:", err);
      alert("❌ Something went wrong while saving attendance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-6">
      <h1 className="text-3xl font-bold text-orange-500 mb-6">
        Mark Attendance
      </h1>

      {/* Class Filter + Date */}
      <div className="mb-4 flex gap-4 items-center">
        <select
          value={filterClass}
          onChange={(e) => setFilterClass(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="">Select Class</option>
          <option value="all">All Classes</option>
          {[...new Set(students.map((s) => s.sections))].map((cls, idx) => (
            <option key={idx} value={cls}>
              {cls}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        />
      </div>

      {/* Attendance Table */}
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full border text-center">
          <thead className="bg-orange-500 text-white">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Section</th>
              <th className="px-4 py-3">Present</th>
            </tr>
          </thead>
          <tbody>
            {!filterClass && (
              <tr>
                <td colSpan={3} className="py-6 text-gray-500">
                  Please select a class to display students.
                </td>
              </tr>
            )}

            {filteredStudents.map((s, idx) => (
              <tr
                key={s._id}
                className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="px-4 py-3">{s.name}</td>
                <td className="px-4 py-3">{s.sections}</td>
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={attendance[s._id] || false}
                    onChange={() => handleToggle(s._id)}
                    disabled={date < new Date().toISOString().split("T")[0]}
                  />
                </td>
              </tr>
            ))}

            {filterClass && filteredStudents.length === 0 && (
              <tr>
                <td colSpan={3} className="py-6 text-gray-500">
                  ❌ No students found for this class.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading || filteredStudents.length === 0}
        className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-lg disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save Attendance"}
      </button>
    </div>
  );
}

export default Attendance;
