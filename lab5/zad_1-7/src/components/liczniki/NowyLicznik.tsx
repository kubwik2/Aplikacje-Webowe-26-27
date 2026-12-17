import { useState } from "react";
import Przycisk from "./Przycisk";

function NowyLicznik() {
  const [licznik, setLicznik] = useState<number>(0);

  const zwiekszLicznik = () => {
    setLicznik((prev) => prev + 1);
  };

  return (
    <div>
      <div>Nowy Licznik: {licznik}</div>
      <Przycisk onDodaj={zwiekszLicznik}></Przycisk>
    </div>
  );
}
export default NowyLicznik;
