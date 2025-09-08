import mongoose, { Schema } from "mongoose";

const employeeSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  gender: String,
  email: String,
  department: String,
  salary: Number,
});

export const Employee = mongoose.model("Employee", employeeSchema);
