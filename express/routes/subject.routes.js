import { Router } from "express";
import validate from "../middleware/validate.middleware.js";
import { postSchema } from "../validator/subject.validator.js";
import {
  getSubject,
  getSubjectById,
  create,
  remove,
  patch,
} from "../controller/subject.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

router.route("/").get(getSubject);
router.route("/:id").get(getSubjectById);
router.route("/").post(validate(postSchema), authMiddleware ,create);
router.route("/:id").delete( authMiddleware , remove);
router.route("/:id").patch( authMiddleware, patch);

export default router;
