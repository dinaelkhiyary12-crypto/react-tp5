export default function RecipeDetails({ recipe, onClose, onToggleFavori, isFavori }) {
  if (!recipe) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>{recipe.strMeal}</h2>

        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal} 
          style={{ width: "260px", borderRadius: "8px" }}
        />

        <p><strong>Catégorie :</strong> {recipe.strCategory}</p>
        <p><strong>Origine :</strong> {recipe.strArea}</p>

        <h3>Instructions :</h3>
        <p>{recipe.strInstructions}</p>

        <button onClick={() => onToggleFavori(recipe)}>
          {isFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
        </button>

        <br /><br />

        <button onClick={onClose}>Fermer</button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  modal: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "400px",
    maxHeight: "90vh",
    overflowY: "auto",
    textAlign: "center"
  }
};
