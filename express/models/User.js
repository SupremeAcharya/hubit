import mongoose from "mongoose";
import { UserRole } from "../utils/global.types.js";
import * as bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, "firstname nabhulana"],
  },
  lastName: String,
  gender: {
    type: String,
    enum: ["male", "female"],
    required: [true, "gender should either be male or female"],
  },
  email: {
    type: String,
    required: [true, "email is required"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Password is required (database)"],
  },
  role: {
    type: String,
    emum: UserRole,
    default: UserRole.STUDENT,
    required: [true, "role is required"],
  },
});

// securing the password field

userSchema.pre("save", async function (next) {
  const user = this;
  if (!user.isModified("password")) return next();
  if (!user.password) return next(new Error("Password is required"));
  try {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

export const User = mongoose.model("User", userSchema);
