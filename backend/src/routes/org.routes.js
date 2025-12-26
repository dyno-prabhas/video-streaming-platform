import express from "express";
import { getOrganizations, updateOrganization } from "../controllers/org.controller.js";

import restrictTo from "../middleware/rbac.js";
import { protect } from "../middleware/auth.js";


const router = express.Router();

router.get("/", protect, getOrganizations);
router.patch("/", protect, restrictTo("admin"), updateOrganization);

export default router;
