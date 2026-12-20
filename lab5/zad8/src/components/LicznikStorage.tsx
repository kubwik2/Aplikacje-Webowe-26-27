import { useEffect, useState } from "react";

function LicznikStorage() {
  const [licznik, setLicznik] = useState<number>(() => {
    const zapisany = localStorage.getItem("moj_licznik");
    return zapisany !== null ? Number(zapisany) : 0;
  });

  useEffect(() => {
    localStorage.setItem("moj_licznik", String(licznik));
  }, [licznik]);

  return (
    <div>
      <div>Licznik (localStorage): {licznik}</div>
      <button onClick={() => setLicznik((prev) => prev + 1)}>Dodaj</button>
    </div>
  );
}

export default LicznikStorage;
