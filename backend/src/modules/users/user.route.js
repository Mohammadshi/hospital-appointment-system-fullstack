import { Router } from "express";

import { authenticate } from "../../middleware/auth.middleware.js";

import { userController } from "./user.controller.js";

import { validate } from "./user.validation.js";

import { updateProfileSchema } from "./user.schema.js";

const router = Router();

router.get(
  "/profile",
  authenticate,
  userController.getProfile
);

router.patch(
  "/profile",
  authenticate,
  validate(updateProfileSchema),
  userController.updateProfile
);

router.delete(
  "/account",
  authenticate,
  userController.deleteAccount
);

export default router;