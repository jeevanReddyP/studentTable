import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import studentsData from "./data/students";
import CreateStudent from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setTimeout(() => {
      const storedStudents = localStorage.getItem("students");

      if (storedStudents) {
        setStudents(JSON.parse(storedStudents));
      } else {
        setStudents(studentsData);
        localStorage.setItem("students", JSON.stringify(studentsData));
      }

      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
  if (!loading) {
    localStorage.setItem("students", JSON.stringify(students));
  }
}, [students, loading]);

  function addStudent(newStudent) {
    setStudents((prevStudents) => [...prevStudents, newStudent]);
  }

  function DeleteStudent(id) {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!isConfirmed) return;

    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  }

  function EditStudent(id) {
    const editStudent = students.find((student) => student.id === id);
    setForm(editStudent);
  }

  function updateStudent(updatedStudent) {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
    setForm(null);
  }

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  async function downloadExcel(data, fileName) {
    if (data.length === 0) {
      alert("No data available to download");
      return;
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Students");

    worksheet.columns = [
      { header: "ID", key: "id", width: 20 },
      { header: "Name", key: "name", width: 25 },
      { header: "Email", key: "email", width: 30 },
      { header: "Age", key: "age", width: 10 },
    ];

    data.forEach((student) => {
      worksheet.addRow({
        id: student.id,
        name: student.name,
        email: student.email,
        age: student.age,
      });
    });

    const buffer = await workbook.xlsx.writeBuffer();

    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(blob, fileName);
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <CreateStudent
            addStudent={addStudent}
            form={form}
            updateStudent={updateStudent}
          />
        }
      />
      <Route
        path="/StudentTable"
        element={
          <StudentTable
            students={filteredStudents}
            allStudents={students}
            loading={loading}
            DeleteStudent={DeleteStudent}
            EditStudent={EditStudent}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            downloadExcel={downloadExcel}
          />
        }
      />
    </Routes>
  );
}

export default App;