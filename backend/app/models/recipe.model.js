import mongoose from "mongoose";

const { Schema } = mongoose;

// remember to update ENUM_UNIT in frontend/src/types/recipe.types.ts as well
export const ENUM_UNIT = [
  "l",
  "dl",
  "cl",
  "ml",
  "msk",
  "tsk",
  "krm",
  "g",
  "hg",
  "kg",
];
export const ENUM_CATEGORY = [
  "Snabbt",
  "Enkelt",
  "Snacks",
  "Storkok",
  "Frukost",
  "Lunch",
  "Middag",
  "Efterrätt",
  "Sött",
  "Dryck",
  "Sallad",
  "Vegetariskt",
  "Veganskt",
];

const arrayLimit = (max) => {
  return function (val) {
    return val.length <= max;
  };
};

const IngredientItemSchema = new Schema(
  {
    amount: { type: Number, min: 0.5, max: 1000, default: undefined },
    unit: { type: String, enum: ENUM_UNIT, default: undefined },
    name: { type: String, required: true, trim: true, min: 2, max: 100 },
    subGroup: {
      type: String,
      trim: true,
      min: 2,
      max: 100,
      default: undefined,
    },
  },
  { _id: false },
);

const ImageSchema = new Schema(
  {
    URL: { type: String, trim: true, required: true },
    alt: { type: String, trim: true, min: 2, max: 500, default: undefined },
  },
  { _id: false },
);

const recipeSchema = new Schema(
  {
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, trim: true, required: true, min: 2, max: 100 },
    portions: { type: Number, default: 4, required: true, min: 1, max: 100 },
    description: {
      type: String,
      trim: true,
      required: true,
      min: 5,
      max: 1000,
    },
    time: { type: Number, default: undefined, min: 5, max: 1440 },
    categories: {
      type: [{ type: String, enum: ENUM_CATEGORY }],
      default: undefined,
      validate: [arrayLimit(3), "{PATH} exceeds the limit of 3 categories"],
    },
    ingredients: {
      type: [IngredientItemSchema],
      required: true,
      validate: [arrayLimit(100), "{PATH} exceeds the limit of 100 items"],
    },
    instructions: {
      type: [{ type: String, trim: true, min: 5, max: 500 }],
      required: true,
      validate: [arrayLimit(50), "{PATH} exceeds the limit of 50 steps"],
    },
    image: { type: ImageSchema, default: undefined },
  },
  { timestamps: true },
);

const Recipe = mongoose.model("Recipe", recipeSchema);
export default Recipe;
