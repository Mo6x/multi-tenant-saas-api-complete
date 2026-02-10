import { Router } from "express";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/login", (_req, res) => {
  const token = jwt.sign(
    { userId: 1, orgId: 1, role: "Owner" },
    process.env.JWT_SECRET!,
    { expiresIn: "1h" }
  );
  res.json({ token });
});

export default router;
