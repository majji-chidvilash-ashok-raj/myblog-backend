import express from "express";
import { createBlog,getAllBlogs,deleteBlog } from "../controllers/blogController.js";
import { authenticationToken, adminOnly } from "../middleware/Auth.js";

const blogRouter = express.Router();


blogRouter.post("/add", authenticationToken, adminOnly, createBlog);

blogRouter.get("/", getAllBlogs);

blogRouter.delete("/delete/:id", authenticationToken, deleteBlog);

export default blogRouter;
