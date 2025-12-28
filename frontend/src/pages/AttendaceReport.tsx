import { useEffect, useState } from "react";
import axios from "axios";

function AttendanceReport() {
  const [students, setStudents] = useState<any[]>([]);
  const [records, setRecords] = useState<any[]>([]);
  const [classes, setClasses] = useState<string[]>([]);
  const [finalData, setFinalData] = useState<any[]>([]);

  const [selectedClass, setSelectedClass] = useState("");
  const [date, setDate] = useState("");

  // ✅ Fetch all students once
  useEffect(() => {
    axios
      .get("http://localhost:5100/read/student")
      .then((res) => {
        setStudents(res.data);
        const uniqueClasses = Array.from(
          new Set(res.data.map((s: any) => s.sections))
        );
        setClasses(uniqueClasses);
      })
      .catch((err) => console.error("Error fetching students:", err));
  }, []);

  // ✅ Fetch attendance report when class/date change
  useEffect(() => {
    if (selectedClass && date) {
      axios
        .get("http://localhost:5100/api/attendance/report", {
          params: { class: selectedClass, date },
        })
        .then((res) => {
          setRecords(res.data);
        })
        .catch((err) => console.error("Error fetching report:", err));
    }
  }, [selectedClass, date]);

  // ✅ Merge students with attendance
  useEffect(() => {
    if (!selectedClass) return;

    const filtered = students.filter(
      (s: any) =>
        s.sections.toLowerCase().replace(/\s/g, "") ===
        selectedClass.toLowerCase().replace(/\s/g, "")
    );

    if (records.length > 0) {
      // Attendance la sameeyay
      const merged = filtered.map((stu) => {
        const found = records.find(
          (r) => r.studentId?.toString() === stu._id.toString()
        );
        return {
          name: stu.name,
          sections: stu.sections,
          status: found ? found.status : "Absent",
        };
      });
      setFinalData(merged);
    } else {
      // Attendance aan la xareyn
      const merged = filtered.map((stu) => ({
        name: stu.name,
        sections: stu.sections,
        status: "Not Marked",
      }));
      setFinalData(merged);
    }
  }, [students, records, selectedClass]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-orange-500">
        📊 Attendance Report
      </h1>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <select
          className="border px-3 py-2 rounded"
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          <option value="">-- Select Class --</option>
          {classes.map((c, i) => (
            <option key={i} value={c}>
              {c}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="border px-3 py-2 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {/* Report Table */}
      {selectedClass && date ? (
        <table className="min-w-full border text-center">
          <thead className="bg-orange-500 text-white">
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Section</th>
              <th className="px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {finalData.map((r, idx) => (
              <tr
                key={idx}
                className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                <td className="px-4 py-2">{r.name}</td>
                <td className="px-4 py-2">{r.sections}</td>
                <td
                  className={`px-4 py-2 font-semibold ${
                    r.status === "Present"
                      ? "text-green-600"
                      : r.status === "Absent"
                      ? "text-red-500"
                      : "text-gray-500"
                  }`}
                >
                  {r.status}
                </td>
              </tr>
            ))}

            {finalData.length === 0 && (
              <tr>
                <td colSpan={3} className="py-6 text-gray-500">
                  ⚠️ No students found for this class.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-500">ℹ️ Please select class and date</p>
      )}
    </div>
  );
}

export default AttendanceReport;
