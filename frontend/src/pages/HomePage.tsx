import { useQuery } from "@tanstack/react-query";

import { recipesQueryOptions } from "../queries/recipe.queries.ts";
import RecipeCard from "../components/RecipeCard/RecipeCard.tsx";

function HomePage() {
  const { data, isLoading, isError, error } = useQuery(recipesQueryOptions());

  return (
    <div>
      <h1>Home Page</h1>
      {isLoading ? (
        <p>Loading recipes...</p>
      ) : isError ? (
        <p>Error loading recipes: {String(error)}</p>
      ) : (
        <div className="recipe-grid">
          {data?.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
       </div>
      )}
    </div>
  );
}
export default HomePage;
