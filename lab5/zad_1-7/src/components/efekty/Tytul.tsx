import { useEffect, useState } from "react";

function Tytul() {
  const [tytul, setTytul] = useState<string>("");

  useEffect(() => {
    document.title = tytul || "React App";
  }, [tytul]);

  return (
    <div>
      <input
        type="text"
        value={tytul}
        onChange={(e) => setTytul(e.target.value)}
        placeholder="Wpisz tytuł karty..."
      />
    </div>
  );
}

export default Tytul;
