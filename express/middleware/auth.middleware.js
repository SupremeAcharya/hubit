import { Student } from "../models/Student.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization");
  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorized aceess. No token provided" });
  }

  const jwtToken = token.replace("Bearer", "").trim();

  try {
    const decodedToken = jwt.verify(jwtToken, process.env.JWT_SECRET);
    // Check the user's status in the database (if deleted after successful authentication or banned)
    const studentData = await Student.findOne({
      email: decodedToken.email,
    }).select({
      password: 0,
    });

    if (!studentData) {
      return res
        .status(401)
        .json({ message: "Unauthorized - Token malformed or invalid" });
    }

    req.user = studentData;
    req.token = token;
    next();
  } catch (error) {
    console.log("JWT Unverified", error);
    return res
      .status(401)
      .json({ message: "Unauthorized - Token malformed or invalid" });
  }
};

export default authMiddleware;
