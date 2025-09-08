import mongoose, { Schema } from "mongoose";

const programSchema = new mongoose.Schema({
  programName: String,
});

export const Program = mongoose.model("Program", programSchema);
