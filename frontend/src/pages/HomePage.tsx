import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { recipesQueryOptions } from "../queries/recipe.queries.ts";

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
        <ul>
          {data?.map((recipe) => (
            <li key={recipe._id}>
              <Link to={`/recipes/${recipe._id}`}>{recipe.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default HomePage;
