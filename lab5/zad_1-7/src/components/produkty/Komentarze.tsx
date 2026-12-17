import { useEffect, useState } from "react";
import Komentarz, { type KomentarzProps } from "./Komentarz";

interface CommentsResponse {
  comments: KomentarzProps[];
}

function Komentarze() {
  const [komentarze, setKomentarze] = useState<KomentarzProps[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/comments")
      .then((res) => res.json())
      .then((data: CommentsResponse) => setKomentarze(data.comments))
      .catch((err) => console.error("Błąd pobierania:", err));
  }, []);

  return (
    <div>
      <h2>Komentarze</h2>
      {komentarze.map((k) => (
        <Komentarz
          key={k.id}
          id={k.id}
          body={k.body}
          postId={k.postId}
          likes={k.likes}
          user={k.user}
        />
      ))}
    </div>
  );
}

export default Komentarze;
