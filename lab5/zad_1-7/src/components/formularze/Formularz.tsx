import { useState } from "react";

function Formularz() {
  const [tekst, setTekst] = useState<string>("");

  return (
    <div>
      <input
        type="text"
        value={tekst}
        onChange={(e) => setTekst(e.target.value)}
        placeholder="pisz tutaj"
      ></input>
      <div>{tekst}</div>
    </div>
  );
}
export default Formularz;
