import { Student } from "../models/Student.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/generateToken.js";
import { User } from "../models/User.js";

const auth = async (req, res) => {
  try {
    const data = req.body;
    const user = await User.findOne({ email: data.email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(data.password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    console.log(isMatch);

    const payload = {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    const token = await generateToken(payload);

    console.log(token);
    return res.json({
      message: "Login successful",
      token,
    });
  } catch (err) {
    console.log("error form the auth controller: ", err);
    // res.status(500).json({ message: "Internal Server Error" });
  }
};

export default auth;
