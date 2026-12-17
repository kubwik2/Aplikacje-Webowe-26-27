import { useState } from "react";
import type { Student } from "./Studenci";
import Dodawanie from "./Dodawanie";

function StudentManager() {
  const [students, setStudents] = useState<Student[]>([
    { imie: "Jan", nazwisko: "Kowalski", rocznik: 2002 },
    { imie: "Anna", nazwisko: "Nowak", rocznik: 2003 },
    { imie: "Piotr", nazwisko: "Wiśniewski", rocznik: 2001 },
  ]);

  const dodajStudenta = (nowyStudent: Student) => {
    setStudents((prev) => [...prev, nowyStudent]);
  };

  return (
    <div>
      <table border={1} cellPadding={6}>
        <thead>
          <tr>
            <th>Imię</th>
            <th>Nazwisko</th>
            <th>Rocznik</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td>{student.imie}</td>
              <td>{student.nazwisko}</td>
              <td>{student.rocznik}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Dodawanie onDodaj={dodajStudenta} />
    </div>
  );
}

export default StudentManager;
