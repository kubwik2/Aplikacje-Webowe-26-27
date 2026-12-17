import Produkt from "./Produkt";

function NowyKoszyk() {
  const Produkty = ["Jabłko", "Gruszka", "Banan", "Pomarańcza", "Truskawka"];

  return (
    <div>
      <h2>Nowy Koszyk</h2>
      {Produkty.map((nazwa, index) => (
        <Produkt key={index} nazwa={nazwa}></Produkt>
      ))}
    </div>
  );
}
export default NowyKoszyk;
