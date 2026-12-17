import { useState } from "react";

function Logowanie() {
  const [nazwa, setNazwa] = useState<string>("");
  const [haslo, setHaslo] = useState<string>("");
  const [powtorzHaslo, setPowtorzHaslo] = useState<string>("");

  const czyPuste = nazwa === "" || haslo === "" || powtorzHaslo === "";

  const handleLogowanie = () => {
    if (haslo !== powtorzHaslo) {
      alert("Hasła nie są zgodne");
    } else {
      alert("Zalogowano poprawnie");
    }
  };

  return (
    <div>
      <div>
        <label>
          Nazwa użytkownika:{" "}
          <input
            type="text"
            value={nazwa}
            onChange={(e) => setNazwa(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Hasło:{" "}
          <input
            type="text"
            value={haslo}
            onChange={(e) => setHaslo(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Powtórz Hasło:{" "}
          <input
            type="text"
            value={powtorzHaslo}
            onChange={(e) => setPowtorzHaslo(e.target.value)}
          />
        </label>
      </div>
      <button disabled={czyPuste} onClick={handleLogowanie}>
        Logowanie
      </button>
    </div>
  );
}

export default Logowanie;
