import { queryOptions } from "@tanstack/react-query";
import type { UseQueryOptions } from "@tanstack/react-query";

import { recipeApi } from "../api/recipe.api.ts";
import type { Recipe, GetRecipesParams } from "../types/recipe.types.ts";

export const recipesQueryOptions = <TData = Recipe[], TError = Error>(
  params?: GetRecipesParams,
  options?: Omit<
    UseQueryOptions<Recipe[], TError, TData>,
    "queryKey" | "queryFn"
  >
) => {
  return queryOptions({
    queryKey: ["recipes", params],
    queryFn: () => recipeApi.getAll(params),
    ...options,
  });
};

export const recipeQueryOptions = <TData = Recipe, TError = Error>(
  id: string,
  options?: Omit<
    UseQueryOptions<Recipe, TError, TData>,
    "queryKey" | "queryFn"
  >
) => {
  return queryOptions({
    queryKey: ["recipe", id],
    queryFn: () => recipeApi.getById(id),
    ...options,
  });
};
