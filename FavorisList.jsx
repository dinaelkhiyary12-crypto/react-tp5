import RecipeItem from "./RecipeItem";

export default function FavorisList({ favoris, onToggleFavori, onShowDetails }) {
  return (
    <div>
      <h2>Mes Favoris</h2>

      {favoris.length === 0 && (
        <p>Aucun favori pour le moment</p>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {favoris.map((r) => (
          <RecipeItem
            key={r.idMeal}
            recipe={r}
            onToggleFavori={onToggleFavori}
            onShowDetails={onShowDetails}
          />
        ))}
      </div>
    </div>
  );
}
