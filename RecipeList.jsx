import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import RecipeItem from "./RecipeItem";
import RecipeDetails from "./RecipeDetails";
import FavorisList from "./FavorisList";

export default function RecipeList() {
  const [recipes, setRecipes] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [selected, setSelected] = useState(null);
  const [showFavoris, setShowFavoris] = useState(false);

  // ---------------------------
  // Chargement initial
  // ---------------------------
  useEffect(() => {
    fetchData("potato");
  }, []);
  const fetchData = async (q) => {
    setLoading(true);
    setMsg("");

    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${q}`
      );

      const data = await res.json();

      if (data.meals === null) {
        setRecipes([]);
        setMsg("Aucune recette trouvée pour cette recherche");
      } else {
        setRecipes(data.meals);
      }
    } catch (error) {
      setMsg("Erreur lors du chargement des données");
    }

    setLoading(false);
  };

  // ---------------------------
  // Gestion Favoris
  // ---------------------------
  const toggleFavori = (recipe) => {
    const exist = favoris.find((f) => f.idMeal === recipe.idMeal);

    if (exist) {
      setFavoris(favoris.filter((f) => f.idMeal !== recipe.idMeal));
    } else {
      setFavoris([...favoris, recipe]);
    }
  };

  // ---------------------------
  // Details
  // ---------------------------
  const showDetails = (recipe) => {
    setSelected(recipe);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Creative Recipe Builder</h1>

      {/* Search Bar */}
      <SearchBar onSearch={fetchData} loading={loading} />

      {/* Boutons */}
      <div style={{ margin: "10px 0" }}>
        <button onClick={() => setShowFavoris(false)}>Lister Tous</button>
        &nbsp;&nbsp;
        <button onClick={() => setShowFavoris(true)}>Lister Favoris</button>
      </div>

      {/* Info */}
      <p>
        <strong>Résultats :</strong> {recipes.length} &nbsp; | &nbsp;
        <strong>Favoris :</strong> {favoris.length}
      </p>

      {/* Message */}
      {msg && <p style={{ color: "red" }}>{msg}</p>}

      {/* Affichage Favoris أو Tous */}
      {showFavoris ? (
        <FavorisList
          favoris={favoris}
          onToggleFavori={toggleFavori}
          onShowDetails={showDetails}
        />
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {recipes.map((r) => (
            <RecipeItem
              key={r.idMeal}
              recipe={r}
              onToggleFavori={toggleFavori}
              onShowDetails={showDetails}
            />
          ))}
        </div>
      )}

      {/* Modal Details */}
      <RecipeDetails
        recipe={selected}
        onClose={() => setSelected(null)}
        onToggleFavori={toggleFavori}
        isFavori={favoris.some((f) => f.idMeal === selected?.idMeal)}
      />
    </div>
  );
}
