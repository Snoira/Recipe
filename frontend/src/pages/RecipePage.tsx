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

function RecipePage({ id }: { id: string }) {
  const { data, isLoading, isError, error } = useQuery(recipeQueryOptions(id));

  if (!data) {
    return <p>Recipe not found.</p>;
  }

  return (
    <div>
      <h1>Recipe Page</h1>
      {isLoading ? (
        <p>Loading recipe...</p>
      ) : isError ? (
        <p>Error loading recipe: {String(error)}</p>
      ) : (
        <div>
          <h2>{data?.title}</h2>
          <p>{data?.description}</p>
        </div>
      )}
    </div>
  );
}

export default RecipePageWrapper;
