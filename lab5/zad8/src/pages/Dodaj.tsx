import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addArticle } from "../articlesStorage";

function Dodaj() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert("Wypełnij tytuł i treść!");
      return;
    }

    addArticle(title.trim(), content.trim());
    navigate("/blog");
  };

  return (
    <div className="card">
      <h1>Dodaj nowy artykuł</h1>
      <form onSubmit={handleSubmit} className="article-form">
        <input
          type="text"
          placeholder="Tytuł artykułu"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          rows={6}
          placeholder="Treść artykułu"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">DODAJ</button>
      </form>
    </div>
  );
}

export default Dodaj;
