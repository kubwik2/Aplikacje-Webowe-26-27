import { useEffect, useState } from "react";

function Licznik() {
  const [licznik, setLicznik] = useState<number>(0);

  useEffect(() => {
    console.log("Hello world");
  }, []);

  useEffect(() => {
    console.log(`Licznik zwiększył się do ${licznik}`);
  }, [licznik]);

  return (
    <div>
      <div>Licznik (efekty): {licznik}</div>
      <button onClick={() => setLicznik((prev) => prev + 1)}>Dodaj</button>
    </div>
  );
}

export default Licznik;
