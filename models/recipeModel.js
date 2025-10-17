// models/recipeModel.js

import mongoose from "mongoose";

// Sub-Schema for individual ingredients
const ingredientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    quantity: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        default: 'grams'
    }
});

// Main Recipe Schema
const recipeSchema = new mongoose.Schema({
    recipeName: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    ingredients: [ingredientSchema], // Array of ingredient objects
}, { timestamps: true });

export const RecipeModel = mongoose.model('Recipe', recipeSchema);