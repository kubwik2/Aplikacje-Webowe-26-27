import { Link, useParams } from "react-router-dom";
import { getArticleById } from "../articlesStorage";

function ArticlePage() {
  const { id } = useParams();
  const article = id ? getArticleById(Number(id)) : undefined;

  if (!article) {
    return (
      <div className="card">
        <h2>Nie znaleziono artykułu</h2>
        <Link to="/blog">← Wróć do listy artykułów</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>{article.title}</h1>
      <p className="article-content">{article.content}</p>
      <hr />
      <Link to="/blog">← Wróć do listy artykułów</Link>
    </div>
  );
}

export default ArticlePage;
