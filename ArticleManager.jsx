import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";

function ArticleManager({ workspaceId }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!workspaceId) return;

    const q = query(
      collection(db, "articles"),
      where("workspaceId", "==", workspaceId)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setArticles(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return () => unsubscribe();
  }, [workspaceId]);

  const createArticle = async () => {
    if (!title || !workspaceId) return;

    await addDoc(collection(db, "articles"), {
      title,
      content,
      tags: tagInput.split(","),
      status: "draft",
      workspaceId:workspaceId,
      createdAt: new Date(),
    });

    setTitle("");
    setContent("");
    setTagInput("");
  };

  const filtered = articles.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white p-4 rounded shadow flex-1">
      <h2 className="font-bold mb-3">Articles</h2>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-3 w-full rounded"
      />

      <div className="mb-4">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />
        <input
          placeholder="Tags (comma separated)"
          value={tagInput}
          onChange={(e) => setTagInput(e.target.value)}
          className="border p-2 w-full mb-2 rounded"
        />
        <button
          onClick={createArticle}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add Article
        </button>
      </div>

      {filtered.map((article) => (
        <div key={article.id} className="border p-3 mb-2 rounded">
          <h3 className="font-semibold">{article.title}</h3>
          <p className="text-sm text-gray-600">{article.content}</p>
          <div className="text-xs mt-1">
            Tags: {article.tags.join(", ")}
          </div>
          <div className="text-xs mt-1">
            Status: {article.status}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ArticleManager;