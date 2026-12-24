import express from "express";

import { reviewComment } from "../controllers/commentController.js";
import { deleteBlog } from "../controllers/blogController.js";


const router = express.Router();

router.patch("/reviewComment/:commentId", reviewComment);
router.delete("/deleteBlog/:id", deleteBlog);

export default router;