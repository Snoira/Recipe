import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

import { recipeQueryOptions } from "../queries/recipe.queries.ts";

// TODO:
// Förbättra loading och error handling
// I mobilläge- Klicka på bilden för att göra den mindre.

const FALLBACK_IMAGE = {
  src: "https://cdn.pixabay.com/photo/2021/07/11/03/48/shish-kebab-6402804_1280.png",
  alt: "Image missing, default stock image of three skewers",
};

function RecipePageWrapper() {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return <p>No recipe ID provided.</p>;
  }

  return <RecipePage id={id} />;
}

function RecipeStat({
  value,
  label,
}: {
  value: string | number;
  label: string;
}) {
  return (
    <div className="recipe-stat" role="group" aria-label={`${label}: ${value}`}>
      <p className="recipe-stat-value" aria-hidden="true">{value}</p>
      <p className="recipe-stat-label" aria-hidden="true">{label}</p>
    </div>
  );
}

function RecipePage({ id }: { id: string }) {
  const { data, isLoading, isError, error } = useQuery(recipeQueryOptions(id));

  return (
    <div>
      {isLoading ? (
        <p>Loading recipe...</p>
      ) : isError ? (
        <p>Error loading recipe: {String(error)}</p>
      ) : !data ? (
        <p>Recipe not found.</p>
      ) : (
        <div className="recipe-page">
          <div className="recipe-header section-wrapper">
            <div className="image-container">
            {data.image ? (
                <img
                  src={data.image.URL}
                  alt={data.image.alt ?? `Image of ${data.title}`}
                />
            ) : (
              <img {...FALLBACK_IMAGE} />
            )}
              </div>
            <div className="recipe-info">
              <h1>{data.title}</h1>
              <p>{data.description}</p>
              <div className="recipe-stats">
                {data.time ? (
                  <RecipeStat value={data.time} label="Minuter" />
                ) : null}
                {data.portions ? (
                  <RecipeStat value={data.portions} label="Portioner" />
                ) : null}
              </div>
            </div>
          </div>
          <div className="recipe-details section-wrapper">
            <div className="ingredients">
              <h2>Ingredienser</h2>
              <ul>
                {data.ingredients.map((ingredientObj, index) => (
                  <li key={index}>
                    <span>
                      {ingredientObj.amount} {ingredientObj.unit}
                    </span>{" "}
                    {ingredientObj.name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="instructions">
              <h2>Instruktioner</h2>
              <ol>
                {data.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RecipePageWrapper;
