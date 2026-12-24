import express from "express";
import { getAllBlogs, postBlog, getABlog} from "../controllers/blogController.js";

const router = express.Router();

router.post("/postBlog", postBlog);

router.get("/getAllBlogs",getAllBlogs);

router.get("/getABlog/:blogId", getABlog);

export default router;