// models/usermodel.js

import mongoose from "mongoose";

// Schema definition
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true }); // Optional: created/updated time ke liye

// Model export
export const UserModel = mongoose.model('User', userSchema);