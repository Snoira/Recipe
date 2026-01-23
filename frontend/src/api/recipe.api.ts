import api from '../lib/axios';
import type { Recipe } from '../types/recipe.types';

const BASE_URL = '/recipes';

export const getAll = async (params?: { category?: string }) => {
  const response = await api.get<Recipe[]>(BASE_URL, { params });
  return response.data;
};