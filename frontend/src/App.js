import { useState } from "react";
import "./App.css";

// Background image from public folder
const backgroundImage = process.env.PUBLIC_URL + "/netflix-bg.png";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchMovies = async () => {
  console.log("Search triggered with query:", query);

  if (!query.trim()) {
    console.log("Empty query — skipping search.");
    return;
  }

  setLoading(true);

  try {
    console.log("Sending request to backend...");
    const res = await fetch(
      `http://127.0.0.1:8000/recommend?q=${encodeURIComponent(query)}`
    );

    const data = await res.json();
    console.log("Frontend received response:", data);

    setResults(data.results || []);

    // ⭐ AUTO-SCROLL TO RESULTS ⭐
    setTimeout(() => {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    }, 200);

  } catch (error) {
    console.error("Frontend Error fetching movies:", error);
  }

  setLoading(false);
};


  return (
    <>
      {/* HERO SECTION */}
      <div
        className="hero"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Logo */}
        <div className="navbar">
          <img
            className="netflix-logo"
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix"
          />
        </div>

        {/* Hero Text */}
        <div className="hero-content">
          <h1 className="hero-title">Unlimited Movies, TV Shows and More.</h1>
          <h2 className="hero-sub">Powered by Netflix-GPT — Semantic AI Search.</h2>

          {/* SEARCH BAR */}
          <div className="search-container">

            <input
              className="input-box"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies like Inception..."
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  console.log("Enter key pressed!");
                  searchMovies();
                }
              }}
            />

            <button
              className="button-red"
              onClick={() => {
                console.log("Search button clicked!");
                searchMovies();
              }}
            >
              Search
            </button>

          </div>

          {loading && (
            <p style={{ marginTop: 20, fontSize: "18px" }}>Loading...</p>
          )}
        </div>
      </div>

      {/* RESULTS SECTION */}
      <div className="result-section">
        {console.log("Rendering results:", results)}

        {results.length === 0 ? (
          <p style={{ color: "#aaa", textAlign: "center" }}>
            No results yet. Try a search.
          </p>
        ) : (
          results.map((movie, i) => (
            <div key={i} className="movie-card">
              <h3>{movie.title}</h3>
              <p>{movie.overview}</p>
              <p style={{ color: "#bbb" }}>
                <strong>Genres:</strong> {movie.genres}
              </p>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default App;
