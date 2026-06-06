import { Router }
from "express";

import {
  registerSchema,
  loginSchema,
} from "./auth.schemas.js";

import { validate }
from "./auth.validation.js";

import { authController }
from "./auth.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";

const router = Router();

router.post(
  "/register",
  validate(registerSchema),
  authController.register
);

router.post(
  "/login",
  validate(loginSchema),
  authController.login
);


router.post(
  "/logout",
  authenticate,
  authController.logout
);

router.get(
  "/profile",
  authenticate,
  authController.getProfile
);

router.patch(
  "/update",
  authenticate,
  validate(updateSchema),
  authController.update
);


export default router;