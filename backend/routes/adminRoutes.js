// routes/adminRoutes.js
import express from "express";
import { loginAdmin, registerAdmin } from "../controllers/admincontroller.js";

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);

export default router;