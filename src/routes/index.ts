import { Router } from "express";
import auth from "./auth.routes";
import orgs from "./organization.routes";
import projects from "./project.routes";

const router = Router();

router.use("/auth", auth);
router.use("/orgs", orgs);
router.use("/projects", projects);

export default router;
