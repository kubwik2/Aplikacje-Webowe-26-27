import { useState } from "react";
import type { Student } from "./Studenci";

interface DodawanieProps {
  onDodaj: (nowyStudent: Student) => void;
}

function Dodawanie({ onDodaj }: DodawanieProps) {
  const [imie, setImie] = useState<string>("");
  const [nazwisko, setNazwisko] = useState<string>("");
  const [rocznik, setRocznik] = useState<string>("");
  const [blad, setBlad] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!imie.trim() || !nazwisko.trim() || !rocznik.trim()) {
      setBlad("Wszystkie pola muszą być wypełnione");
      return;
    }

    const rocznikLiczba = Number(rocznik);
    if (isNaN(rocznikLiczba)) {
      setBlad("Rocznik musi być liczbą");
      return;
    }

    onDodaj({
      imie: imie.trim(),
      nazwisko: nazwisko.trim(),
      rocznik: rocznikLiczba,
    });

    // Czyszczenie formularza
    setImie("");
    setNazwisko("");
    setRocznik("");
    setBlad("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "12px" }}>
      <input
        type="text"
        placeholder="Imię"
        value={imie}
        onChange={(e) => setImie(e.target.value)}
      />
      <input
        type="text"
        placeholder="Nazwisko"
        value={nazwisko}
        onChange={(e) => setNazwisko(e.target.value)}
      />
      <input
        type="text"
        placeholder="Rocznik"
        value={rocznik}
        onChange={(e) => setRocznik(e.target.value)}
      />
      <button type="submit">Dodaj</button>
      {blad && <div style={{ color: "red" }}>{blad}</div>}
    </form>
  );
}

export default Dodawanie;
