import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="card home-card">
      <h1>Witaj na moim blogu!</h1>
      <p>Przeglądaj artykuły lub dodaj własny wpis.</p>
      <Link to="/blog" className="btn-primary">
        Przejdź do bloga →
      </Link>
    </div>
  );
}

export default Home;
