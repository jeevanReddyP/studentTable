import { useNavigate } from "react-router-dom";

function StudentTable({
  students,
  allStudents,
  loading,
  DeleteStudent,
  EditStudent,
  searchTerm,
  setSearchTerm,
  downloadExcel,
}) {
  const navigate = useNavigate();

  if (loading) {
    return <h1 className="text-center text-2xl mt-10">Loading...</h1>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 to-pink-500 p-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold text-white">Students Table</h1>

        <button
          onClick={() => navigate("/StudentForm")}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          Add Student
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name or email"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-full md:w-1/3 bg-white"
        />

        <button
          onClick={() => downloadExcel(allStudents, "all_students.xlsx")}
          className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded"
        >
          Download Full Data
        </button>

        <button
          onClick={() => downloadExcel(students, "filtered_students.xlsx")}
          className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded"
        >
          Download Filtered Data
        </button>
      </div>

      <table className="w-full table-fixed text-center border-collapse bg-white shadow-lg rounded overflow-hidden">
        <thead className="bg-[#3B2F4A] text-white">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Age</th>
            <th className="p-3">Edit</th>
            <th className="p-3">Delete</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id} className="border-b">
                <td className="p-3">{student.id}</td>
                <td className="p-3">{student.name}</td>
                <td className="p-3">{student.email}</td>
                <td className="p-3">{student.age}</td>
                <td className="p-3">
                  <button
                    onClick={() => {
                      EditStudent(student.id);
                      navigate("/StudentForm");
                    }}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                </td>
                <td className="p-3">
                  <button
                    onClick={() => DeleteStudent(student.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="p-3 text-center text-red-500 font-semibold">
                No students found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;