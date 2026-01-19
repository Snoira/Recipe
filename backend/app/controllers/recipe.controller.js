import { ZodError, prettifyError } from "zod";

import Recipe from "../models/recipe.model.js";
import Logger from "../utils/logger.js";
import { recipeSchema } from "../lib/zod/recipe.schema.js";

const capitalizeFirstLetter = (string) => {
  const firstLetter = string.charAt(0).toUpperCase();
  const restOfString = string.slice(1).toLowerCase();
  return firstLetter + restOfString;
};

const formatValues = (values) => {
  values.title = capitalizeFirstLetter(values.title);
  for (const ingredient of values.ingredients) {
    if (ingredient.name) {
      ingredient.name = capitalizeFirstLetter(ingredient.name);
    }
    if (ingredient.subGroup) {
      ingredient.subGroup = ingredient.subGroup.toLowerCase();
    }
  }
  //todo: vidare normalisering av data, t.ex amount+enhet (volym,vikt i ml,g) och liknande.

  return values;
};

export async function createRecipe(req, res) {
  const author = req.userId;
  try {
    if (!author) {
      return res.status(400).json({ message: "Missing author" });
    }
    if (!req.body) {
      return res.status(400).json({ message: "Missing recipe data" });
    }

    const recipeInputs = recipeSchema.parse(req.body);
    const formattedRecipe = formatValues(recipeInputs);

    const newRecipe = await Recipe.create({ ...formattedRecipe, author });
    if (newRecipe) {
      return res.status(201).json(newRecipe);
    }
  } catch (error) {
    if (error instanceof ZodError) {
      const prettyError = prettifyError(error);
      Logger.error("Validation error in createRecipe: \n", prettyError);
      return res.status(400).json({ message: prettyError });
    }

    Logger.error("Error in createRecipe:", error);
    return res.status(500).json({ message: error.message });
  }
}
