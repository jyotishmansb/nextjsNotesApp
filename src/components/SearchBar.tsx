"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);

  // Debounce the search input
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (query !== initialQuery) {
        if (query) {
          router.push(`/?q=${encodeURIComponent(query)}`);
        } else {
          router.push(`/`);
        }
      }
    }, 300); // 300ms delay

    return () => clearTimeout(timeoutId);
  }, [query, router, initialQuery]);

  return (
    <div style={{ marginBottom: "2rem" }}>
      <input
        type="text"
        placeholder="Search notes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="form-input"
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "0.75rem 1rem",
          borderRadius: "var(--radius-lg)",
          backgroundColor: "rgba(30, 41, 59, 0.5)",
          border: "1px solid var(--border-color)",
        }}
      />
    </div>
  );
}
