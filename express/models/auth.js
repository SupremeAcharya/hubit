import mongoose, { Schema } from "mongoose";

const authSchema = new mongoose.Schema({
  email: String,
  password: String,
});

export const auth = mongoose.model("Auth", authSchema);

