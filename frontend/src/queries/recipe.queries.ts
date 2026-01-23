import {queryOptions} from "@tanstack/react-query";
import type {UseQueryOptions} from "@tanstack/react-query";
import {getAll} from "../api/recipe.api.ts";
import type {Recipe} from "../types/recipe.types.ts";

type getRecipesParams = {
    category?: string;
};

export const recipesQueryOptions = <
    TData = Recipe[], 
    TError = Error
>(
    params?: getRecipesParams,
    options?: Omit<UseQueryOptions<Recipe[], TError, TData>, 'queryKey' | 'queryFn'>
) => {
    return queryOptions({
        queryKey: ['recipes', params],
        queryFn: () => getAll(params),
        ...options
    });
};



