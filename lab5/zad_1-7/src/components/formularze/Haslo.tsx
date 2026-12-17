import { useState } from "react";

function Haslo() {
  const [haslo, setHaslo] = useState<string>("");
  const [powtorzHaslo, setPowtorzHaslo] = useState<string>("");

  let message = "";
  if (haslo === "" && powtorzHaslo === "") {
    message = "Wpisz haslo";
  } else if (haslo !== powtorzHaslo) {
    message = "Hasla są rozne";
  }

  return (
    <div>
      <div>
        <label>
          Hasło:{" "}
          <input
            type="text"
            value={haslo}
            onChange={(e) => setHaslo(e.target.value)}
          ></input>
        </label>
      </div>
      <div>
        <label>
          Powtórz Hasło:{" "}
          <input
            type="text"
            value={powtorzHaslo}
            onChange={(e) => setPowtorzHaslo(e.target.value)}
          ></input>
        </label>
      </div>
      <div>{message}</div>
    </div>
  );
}
export default Haslo;
