import express from "express";
import { postToLinkedIn } from "../controllers/postController.js";

const router = express.Router();
router.post("/", postToLinkedIn);

export default router;
