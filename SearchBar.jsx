import { useState } from "react";

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (query.length < 3) {
      setError("La zone de recherche doit contenir au moins 3 caractères");
      return;
    }

    setError("");
    onSearch(query); // كنرسل البحث للـ parent
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    // Validation en temps réel
    if (value.length < 3) {
      setError("La zone de recherche doit contenir au moins 3 caractères");
    } else {
      setError("");
    }
  };

  return (
    <div style={styles.container}>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Rechercher une recette..."
        style={styles.input}
      />

      <button onClick={handleSearch} style={styles.btn}>
        Rechercher
      </button>

      {/* Message erreur */}
      {error && <p style={styles.error}>{error}</p>}

      {/* Message chargement */}
      {loading && <p style={styles.loading}>Chargement en cours...</p>}
    </div>
  );
}

const styles = {
  container: {
    marginBottom: "20px",
    textAlign: "center"
  },
  input: {
    width: "260px",
    padding: "8px",
    border: "1px solid gray",
    borderRadius: "5px",
    marginRight: "10px"
  },
  btn: {
    padding: "8px 15px",
    background: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  error: {
    color: "red",
    marginTop: "5px"
  },
  loading: {
    color: "green",
    marginTop: "5px",
    fontWeight: "bold"
  }
};
