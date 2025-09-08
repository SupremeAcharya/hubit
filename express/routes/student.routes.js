import { Router } from "express";
import validate from "../middleware/validate.middleware.js";
import { patchSchema, postSchema } from "../validator/student.validator.js";
// import auth from "../controller/auth.controller.js";
import {
  getStudent,
  getStudentById,
  create,
  remove,
  patch,
} from "../controller/student.controller.js";
import upload from "../utils/upload.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

router.route("/").get(getStudent);
router.route("/:id").get(getStudentById);
router.route("/").post(upload.single("image"), validate(postSchema), authMiddleware , create);
router.route("/:id").delete( authMiddleware, remove);
router.route("/:id").patch(validate(patchSchema), authMiddleware , patch);

export default router;
