import { useState } from "react";

export interface User {
  id: number;
  username: string;
  fullName: string;
}

export interface KomentarzProps {
  id: number;
  body: string;
  postId: number;
  likes: number;
  user: User;
}

function Komentarz({ id, body, postId, likes, user }: KomentarzProps) {
  const [liczbaPolubien, setLiczbaPolubien] = useState<number>(likes);

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "12px",
        marginBottom: "10px",
        maxWidth: "500px",
        backgroundColor: "#f9f9f9",
        color: "#222",
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: "4px" }}>
        {user.fullName}{" "}
        <span style={{ color: "#666", fontWeight: "normal" }}>
          @{user.username}
        </span>
      </div>
      <p style={{ margin: "8px 0" }}>{body}</p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "0.9em",
          color: "#555",
        }}
      >
        <span>
          Post #{postId} | ID komentarza: {id}
        </span>
        <div>
          <button onClick={() => setLiczbaPolubien((prev) => prev + 1)}>
            👍
          </button>{" "}
          <strong>{liczbaPolubien}</strong>{" "}
          <button onClick={() => setLiczbaPolubien((prev) => prev - 1)}>
            👎
          </button>
        </div>
      </div>
    </div>
  );
}

export default Komentarz;
