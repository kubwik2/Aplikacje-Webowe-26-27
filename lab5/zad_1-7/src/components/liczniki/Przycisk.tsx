interface PrzyciskProps {
  onDodaj: () => void;
}

function Przycisk({ onDodaj }: PrzyciskProps) {
  return <button onClick={onDodaj}> Dodaj</button>;
}
export default Przycisk;
