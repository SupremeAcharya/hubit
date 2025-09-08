import express from "express";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import cors from "cors";


// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



import { clConnection } from "./utils/db.js";
import programRouter from "./routes/program.routes.js";
import semesterRouter from "./routes/semester.routes.js";
import studentRouter from "./routes/student.routes.js";
import subjectRouter from "./routes/subject.routes.js";
import authRouter from "./routes/auth.routes.js";

const app = express();
const PORT = 3001;


app.use(cors({
  origin: "http://localhost:5173", // frontend origin
  credentials: true, // if you send cookies or auth headers
}));

app.use(express.json());

const server = async () => {
  try {
    const cl = await clConnection();
    if (cl) {
      app.listen(PORT, () => {
        console.log(`listening on port: ${PORT}`);
      });
    }
  } catch (err) {
    console.log(err);
  }
};

// Serve static files from the uploads folder
app.use("/public", express.static(path.join(__dirname, "./uploads")));
app.use("/api/auth", authRouter);
app.use("/api/program", programRouter);
app.use("/api/semester", semesterRouter);
app.use("/api/student", studentRouter);
app.use("/api/subject", subjectRouter);

server();
