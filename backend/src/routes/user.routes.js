import express from "express";

import restrictTo from "../middleware/rbac.js";
import { deleteUser, getUsers, updateUserRole } from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.js";


const router = express.Router();

// GET all users (ADMIN only)
router.get(
  "/",
  protect,
  restrictTo("admin"),
  getUsers
);

// ADMIN only
router.patch(
  "/:id/role",
  protect,
  restrictTo("admin"),
  updateUserRole
);


router.delete(
  "/:id",
  protect,
  restrictTo("admin"),
  deleteUser
);

export default router;
