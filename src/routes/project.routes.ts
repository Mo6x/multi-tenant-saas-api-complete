import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { requireRole } from "../middleware/roles";
import * as controller from "../controllers/project.controller";

const router = Router();

router.post("/", authenticate, requireRole(["Owner","Admin"]), controller.create);
router.get("/", authenticate, controller.list);
router.delete("/:id", authenticate, requireRole(["Owner"]), controller.remove);

export default router;
