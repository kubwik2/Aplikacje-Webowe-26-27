import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import ArticlePage from "./pages/ArticlePage";
import Dodaj from "./pages/Dodaj";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Strona główna</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/dodaj">Dodaj artykuł</Link>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/article/:id" element={<ArticlePage />} />
          <Route path="/dodaj" element={<Dodaj />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
