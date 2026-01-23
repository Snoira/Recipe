import api from "../lib/axios";
import type { Recipe, GetRecipesParams } from "../types/recipe.types";

const BASE_URL = "/recipes";

export const recipeApi = {
  getAll: async (params?: GetRecipesParams) => {
    const response = await api.get<Recipe[]>(BASE_URL, { params });
    return response.data;
  },
  getById: async (id: string) => {
    const response = await api.get<Recipe>(`${BASE_URL}/${id}`);
    return response.data;
  },
};
