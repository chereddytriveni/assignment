import React, { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await response.json();
      setBooks(data.docs.slice(0, 15)); // limit results
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") searchBooks();
  };

  return (
    <div className="container">
      <h1>📚 Book Finder</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by book title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={searchBooks}>Search</button>
      </div>

      {loading && <p className="loading">Loading...</p>}

      <div className="results">
        {books.length === 0 && !loading && (
          <p className="no-results">No results yet. Try searching!</p>
        )}

        {books.map((book, index) => (
          <div key={index} className="book-card">
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
              />
            ) : (
              <div className="no-cover">No Cover</div>
            )}
            <div className="book-info">
              <h3>{book.title}</h3>
              <p>
                <strong>Author:</strong>{" "}
                {book.author_name ? book.author_name.join(", ") : "Unknown"}
              </p>
              <p>
                <strong>Year:</strong> {book.first_publish_year || "N/A"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
