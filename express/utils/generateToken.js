import dotenv from "dotenv";
import jwt from "jsonwebtoken";
dotenv.config();

const secret = process.env.JWT_SECRET;

export const generateToken = async (payload) => {
  try {
    const { email, firstName, lastName } = payload;
    const token = jwt.sign({ email, firstName, lastName }, secret, {
      expiresIn: "1d",
    });
    return token;
  } catch (error) {
    console.log(error);
  }
};
