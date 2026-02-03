import { Link } from "react-router-dom";
import style from "./RecipeCard.module.css";
import type { Recipe } from "../../types/recipe.types";

const FALLBACK_IMAGE = {
  src: "https://cdn.pixabay.com/photo/2021/07/11/03/48/shish-kebab-6402804_1280.png",
  alt: "Image missing, default stock image of three skewers",
};

const RecipeCard = ({ recipe }: { recipe: Recipe }) => {
  return (
    <Link
      className={style.cardLink}
      to={`/recipes/${recipe._id}`}
      aria-label={`View recipe for ${recipe.title}`}
    >
      <article className={style.card}>
        {recipe.image ? (
          <img
            className={style.cardImage}
            src={recipe.image.URL}
            alt={recipe.image.alt || `Image of ${recipe.title}`}
          />
        ) : (
          <img className={style.cardImage} {...FALLBACK_IMAGE} />
        )}
        <div className={style.cardContent}>
          <h2 className={style.title}>{recipe.title}</h2>
        </div>
      </article>
    </Link>
  );
};

export default RecipeCard;
