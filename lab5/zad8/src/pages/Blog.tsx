import { Link } from "react-router-dom";
import { getArticles } from "../articlesStorage";

function Blog() {
  const articles = getArticles();

  return (
    <div>
      <div className="blog-header">
        <h1>Artykuły</h1>
        <Link to="/dodaj" className="btn-primary">
          + Dodaj nowy artykuł
        </Link>
      </div>

      {articles.length === 0 ? (
        <p className="empty-state">Brak artykułów. Dodaj pierwszy!</p>
      ) : (
        <ul className="article-list">
          {articles.map((article) => (
            <li key={article.id} className="article-item">
              <Link to={`/article/${article.id}`}>{article.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Blog;
