import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

import { recipeQueryOptions } from "../queries/recipe.queries.ts";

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
    <div className="recipe-stat">
      <p className="recipe-stat-value">{value}</p>
      <p className="recipe-stat-label">{label}</p>
    </div>
  );
}

function RecipePage({ id }: { id: string }) {
  const { data, isLoading, isError, error } = useQuery(recipeQueryOptions(id));

  if (!data) {
    return <p>Recipe not found.</p>;
  }

  return (
    <div>
      {isLoading ? (
        <p>Loading recipe...</p>
      ) : isError ? (
        <p>Error loading recipe: {String(error)}</p>
      ) : (
        <div className="recipe-page">
          <div className="recipe-header">
            {data.image ? (
              <div className="image-container">
                <img
                  src={data.image.URL}
                  alt={data.image.alt ?? "data.title"}
                />
              </div>
            ) : (
              <p>No image available</p>
            )}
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
          <div className="recipe-details">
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
