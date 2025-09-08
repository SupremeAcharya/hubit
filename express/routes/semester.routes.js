import { Router } from "express";
import validate from "../middleware/validate.middleware.js";
import { postSchema } from "../validator/program.validator.js";

import {
  getSemester,
  getSemesterById,
  create,
  remove,
  patch,
} from "../controller/semester.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

router.route("/").get(getSemester);
router.route("/:id").get(getSemesterById);
router.route("/").post(validate(postSchema), authMiddleware ,create);
router.route("/:id").delete( authMiddleware , remove);
router.route("/:id").patch( authMiddleware , patch);

export default router;
