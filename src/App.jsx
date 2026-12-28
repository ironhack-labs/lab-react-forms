import { useState } from "react";
import "./App.css";
import studentsData from "./assets/students.json";
import AddStudent from "./components/AddStudent";
import Navbar from "./components/Navbar";
import StudentCard from "./components/StudentCard";
import TableHeader from "./components/TableHeader";

function App() {
  const [students, setStudents] = useState(studentsData);
  const handleAddStudent = (newStudent) => {
    setStudents((current) => [newStudent, ...current]);
  }; //to avoid relying on the state value captured by the handler.

  return (
    <div className="App pt-20">
      <Navbar />

      {/* FORM */}
      <AddStudent handleAddStudent={handleAddStudent} />
      {/* FORM END */}

      {/* TABLE/LIST HEADER */}
      <TableHeader />

      {/* STUDENT LIST */}
      {students &&
        students.map((student) => {
          return <StudentCard key={student.email} {...student} />;
        })}
    </div>
  );
}

export default App;
