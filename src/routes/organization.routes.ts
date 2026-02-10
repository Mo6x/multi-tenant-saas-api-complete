import { Router } from "express";
import * as controller from "../controllers/organization.controller";
import { authenticate } from "../middleware/auth";

const router = Router();

router.post("/", authenticate, controller.create);
router.get("/:id", authenticate, controller.getById);

export default router;
