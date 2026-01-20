import Express from "express";
import {
  createRecipe,
  getRecipes,
  getRecipeById,
  editRecipe,
  deleteRecipe,
} from "../controllers/recipe.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const recipeRouter = Express.Router();

recipeRouter.post("/create", authMiddleware, createRecipe);
recipeRouter.get("/", getRecipes);
recipeRouter.get("/:id", getRecipeById);
recipeRouter.put("/:id/edit", authMiddleware, editRecipe);
recipeRouter.delete("/:id/delete", authMiddleware, deleteRecipe);

export default recipeRouter;
