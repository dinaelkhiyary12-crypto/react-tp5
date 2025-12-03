import { useState } from "react";

export default function RecipeItem({ recipe, onToggleFavori, onShowDetails }) {
  const [isFavori, setIsFavori] = useState(false);

  const toggleFavori = () => {
    setIsFavori(!isFavori);
    onToggleFavori(recipe);
  };

  return (
    <div className="recipe-card" style={styles.card}>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} style={styles.image} />

      <h3 style={styles.title}>{recipe.strMeal}</h3>
      <p style={styles.categorie}>{recipe.strCategory}</p>

      {/* Etoile favori */}
      <span
        onClick={toggleFavori}
        style={{ ...styles.star, color: isFavori ? "gold" : "gray" }}
      >
        ★
      </span>

      <div style={styles.buttons}>
        <button onClick={() => onShowDetails(recipe)} style={styles.btn}>
          Voir Détails
        </button>

        <a href={recipe.strSource} target="_blank" rel="noreferrer">
          <button style={styles.btn}>Source</button>
        </a>
      </div>
    </div>
  );
}

// Styles simples
const styles = {
  card: {
    width: "250px",
    padding: "15px",
    borderRadius: "10px",
    background: "#fff",
    boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
    margin: "10px",
    textAlign: "center"
  },
  image: {
    width: "100%",
    borderRadius: "10px"
  },
  title: {
    margin: "10px 0 5px",
    fontWeight: "bold"
  },
  categorie: {
    color: "gray"
  },
  star: {
    fontSize: "25px",
    cursor: "pointer"
  },
  buttons: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-between"
  },
  btn: {
    padding: "5px 10px",
    background: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};
