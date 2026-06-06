"use client";
import { useEffect, useState } from "react";
import { getSocket } from "./lib/socket";
import Link from "next/link";

export default function HomePage() {
  const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/feed`)
      .then((r) => r.json())
      .then((res) => setFeeds(res.data))
      .catch(() => setError("Failed to load feeds"))
      .finally(() => setLoading(false));

    const socket = getSocket();

    function handleNewFeed(feed) {
      setFeeds((prev) => {
        // Prevent duplicate events
        if (prev.find((f) => f.id === feed.id)) return prev;
        return [feed, ...prev];
      });
    }

    socket.on("new_feed", handleNewFeed);
    return () => socket.off("new_feed", handleNewFeed);
  }, []);

  return (
    <main style={{ maxWidth: 700, margin: "40px auto", padding: "0 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>SyncUp Feed</h1>
        <Link href="/admin">
          <button>+ Add Feed</button>
        </Link>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && feeds.length === 0 && <p>No feeds yet. Be the first to post!</p>}

      {feeds.map((feed) => (
        <div
          key={feed.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: 8,
            padding: "16px",
            marginBottom: 16,
          }}
        >
          <h3 style={{ margin: "0 0 8px" }}>{feed.title}</h3>
          <p style={{ margin: "0 0 8px" }}>{feed.content}</p>
          <small style={{ color: "#888" }}>
            {new Date(feed.created_at).toLocaleString()}
          </small>
        </div>
      ))}
    </main>
  );
}
