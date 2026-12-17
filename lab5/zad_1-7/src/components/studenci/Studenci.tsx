export interface Student {
  imie: string;
  nazwisko: string;
  rocznik: number;
}

function Studenci() {
  const Students: Student[] = [
    { imie: "Jan", nazwisko: "Kowalski", rocznik: 2002 },
    { imie: "Anna", nazwisko: "Nowak", rocznik: 2003 },
    { imie: "Jakub", nazwisko: "Wiśniewski", rocznik: 2001 },
  ];

  return (
    <table border={1} cellPadding={6}>
      <thead>
        <tr>
          <th>Imię</th>
          <th>Nazwisko</th>
          <th>Rocznik</th>
        </tr>
      </thead>
      <tbody>
        {Students.map((student, index) => (
          <tr key={index}>
            <td>{student.imie}</td>
            <td>{student.nazwisko}</td>
            <td>{student.rocznik}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default Studenci;
