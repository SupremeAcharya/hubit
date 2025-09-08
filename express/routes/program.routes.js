import { Router } from "express";
import { postSchema } from "../validator/program.validator.js";
import validate from "../middleware/validate.middleware.js";
import {
  getProgram,
  getProgramById,
  create,
  remove,
  patch,
} from "../controller/program.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

router.route("/").get(getProgram);
router.route("/:id").get(getProgramById);
router.route("/").post(validate(postSchema), authMiddleware, create);
router.route("/:id").delete( authMiddleware, remove);
router.route("/:id").patch( authMiddleware, patch);

export default router;
