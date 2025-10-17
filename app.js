// --- Import Dependencies ---
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// Models Import
import { UserModel } from "./models/usermodel.js";
import { RecipeModel } from "./models/recipeModel.js";

// --- Initialize App ---
const app = express();
const PORT = 5000;
const HOST = "0.0.0.0"; // Local + Mobile access ke liye

// --- Middleware ---
app.use(express.json());

// ✅ Allow all origins for testing (mobile ke liye important)
app.use(cors({ origin: "*" }));

// --- MongoDB Connection ---
const MONGO_URI =
  "mongodb+srv://QA112:O88y6dyznKw1PVOD@qa.dgqd0gb.mongodb.net/?retryWrites=true&w=majority&appName=QA";

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err.message));

// ------------------------------------------
// --- USER ROUTES ---
// ------------------------------------------
app.post("/api/users/register", async (req, res) => {
  try {
    const newUser = new UserModel(req.body);
    await newUser.save();
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: newUser,
    });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(400).json({ success: false, error: error.message });
  }
});

// ------------------------------------------
// --- RECIPE ROUTES ---
// ------------------------------------------

// 1️⃣ Save Recipe
app.post("/api/recipes/save", async (req, res) => {
  try {
    const { recipeName, ingredients } = req.body;

    if (!recipeName || !ingredients || !ingredients.length) {
      return res.status(400).json({
        success: false,
        message: "Recipe name and ingredients are required",
      });
    }

    const newRecipe = new RecipeModel({ recipeName, ingredients });
    await newRecipe.save();

    res.status(201).json({
      success: true,
      message: "Recipe saved successfully",
      recipe: newRecipe,
    });
  } catch (error) {
    console.error("Recipe Save Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2️⃣ Get All Recipes
app.get("/api/recipes", async (req, res) => {
  try {
    const recipes = await RecipeModel.find({});
    res.status(200).json({ success: true, recipes });
  } catch (error) {
    console.error("Fetch Recipes Error:", error);
    res.status(500).json({ success: false, error: "Failed to fetch recipes" });
  }
});

// ------------------------------------------
// --- TEST ROUTE ---
// ------------------------------------------
app.get("/test", (req, res) => {
  res.json({ message: "🚀 API working fine!" });
});

// --- START SERVER ---
app.listen(PORT, HOST, () => {
  console.log(`✅ Server running on http://${HOST}:${PORT}`);
  console.log(`🌐 Test API: http://localhost:${PORT}/test`);
});
