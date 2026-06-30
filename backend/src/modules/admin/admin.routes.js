import { Router } from "express";

import adminController from "./admin.controller.js";

import { authenticate } from "../../middleware/auth.middleware.js";

import { isAdmin } from "../../middleware/admin.middleware.js";

import { validate } from "./admin.validation.js";

import { idSchema, updateUserRoleSchema } from "./admin.schema.js";

const router = Router();

router.get(
  "/users",
  authenticate,
  isAdmin,
  adminController.users
);

router.get(
  "/doctors",
  authenticate,
  isAdmin,
  adminController.doctors
);

router.patch(
  "/users/:id/role",
  authenticate,
  isAdmin,
  validate(updateUserRoleSchema),
  adminController.updateRole
);


router.delete(
  "/users/:id",
  authenticate,
  isAdmin,
  adminController.deleteUser
);


export default router;
