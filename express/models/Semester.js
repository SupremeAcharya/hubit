import mongoose, { Schema } from "mongoose";

const semesterSchema = new mongoose.Schema({
  semester: String,
});

export const Semester = mongoose.model("Semester", semesterSchema);
