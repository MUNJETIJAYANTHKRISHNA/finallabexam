import React, { useEffect } from "react";
import "./student.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const students = [
    { id: 1, name: "Aisha", dob: "2002-04-11" },
    { id: 2, name: "Rahul", dob: "2000-12-21" },
    { id: 3, name: "John", dob: "1999-09-15" },
    { id: 4, name: "Neha", dob: "2001-05-10" },
    { id: 5, name: "Kiran", dob: "2003-03-18" },
    { id: 6, name: "Sara", dob: "2002-09-25" },
    { id: 7, name: "Arjun", dob: "2001-12-05" },
    { id: 8, name: "Ishaan", dob: "2000-06-14" },
    { id: 9, name: "Meera", dob: "1999-11-28" },
    { id: 10, name: "Ravi", dob: "2003-07-30" },
  ];

  const today = new Date().toISOString().slice(5, 10);

  useEffect(() => {
    students.forEach((s) => {
      if (s.dob.slice(5, 10) === today) {
        toast.success(`🎂 Today is ${s.name}'s Birthday!`);
      }
    });
  }, []);

  return (
    <div className="container">
      <h2>Students List</h2>

      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>DOB</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => {
            const isBirthday = s.dob.slice(5, 10) === today;
            return (
              <tr key={s.id} className={isBirthday ? "birthday" : ""}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.dob}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <ToastContainer />
    </div>
  );
}

export default App;
