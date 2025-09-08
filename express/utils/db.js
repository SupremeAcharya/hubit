import mongoose from "mongoose";

const clConnection = async () => {
  try {
    const connection = await mongoose.connect(
      "mongodb://127.0.0.1:27017/college"
    );
    if (connection) {
      console.log("college database connected successfully");
      return connection;
    }
  } catch (err) {
    console.log("error while connecting to college database");
  }
};

export { clConnection };
