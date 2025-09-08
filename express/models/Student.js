import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";

const studentschema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  gender: String,
  program: [{ type: Schema.Types.ObjectId, ref: "Program" }],
  semester: [{ type: Schema.Types.ObjectId, ref: "Semester" }],
  email: String,
  image: String,
  user: [{ type: String, ref: "User", required: [true, "user is required"] }],
});



export const Student = mongoose.model("Student", studentschema);
