import { useEffect, useState } from "react";

function Odliczanie() {
  const [licznik, setLicznik] = useState<number>(15.0);
  const [czyDziala, setCzyDziala] = useState<boolean>(false);

  const czyZakonczone = licznik <= 0;

  useEffect(() => {
    if (!czyDziala || czyZakonczone) return;

    const interval = setInterval(() => {
      setLicznik((prev) => {
        const nowaWartosc = Number((prev - 0.1).toFixed(1));
        if (nowaWartosc <= 0) {
          setCzyDziala(false);
          return 0;
        }
        return nowaWartosc;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [czyDziala, czyZakonczone]);

  let tekstPrzycisku = czyDziala ? "STOP" : "START";
  if (czyZakonczone) {
    tekstPrzycisku = "Odliczanie zakończone";
  }

  return (
    <div>
      <div>{licznik.toFixed(1)} sek</div>
      <button
        disabled={czyZakonczone}
        onClick={() => setCzyDziala((prev) => !prev)}
      >
        {tekstPrzycisku}
      </button>
    </div>
  );
}

export default Odliczanie;
