import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { postContact } from "../controllers/contactController.js";

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many messages were sent. Please wait a little and try again." },
});

router.post("/", contactLimiter, postContact);

export default router;
