import { Router } from "express";
import validate from "../middleware/validate.middleware.js";
import auth from "../controller/auth.controller.js";
import { authSchema } from "../validator/auth.validator.js";

const router = Router();

router.route("/login").post(validate(authSchema),auth);


export default router;
