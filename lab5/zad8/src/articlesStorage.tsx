export interface Article {
  id: number;
  title: string;
  content: string;
}

const STORAGE_KEY = "blog_articles";

export function getArticles(): Article[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data) as Article[];
  } catch {
    return [];
  }
}

export function addArticle(title: string, content: string): Article {
  const articles = getArticles();
  const newArticle: Article = {
    id: Date.now(),
    title,
    content,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...articles, newArticle]));
  return newArticle;
}

export function getArticleById(id: number): Article | undefined {
  return getArticles().find((a) => a.id === id);
}
