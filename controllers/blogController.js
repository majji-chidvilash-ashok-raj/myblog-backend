import Blog from "../models/blogModel.js";


export const createBlog = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const newBlog = await Blog.create({
      title,
      description,
      author: req.user.id,
    });

    return res.status(201).json({
      message: "Blog created successfully",
      blog: newBlog,
    });
  } catch (error) {
    console.error("Blog Creation Error:", error);
    return res.status(500).json({
      message: "Error creating blog",
      error: error.message,
    });
  }
};


export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "username email role -_id") 
      .sort({ createdAt: -1 }); 

    return res.status(200).json({
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    console.error("Fetch Blogs Error:", error);
    return res.status(500).json({
      message: "Error fetching blogs",
      error: error.message,
    });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const { id: blogId } = req.params;

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

  
    const userId = req.user._id || req.user.id;
    const isOwner = blog.author.toString() === userId.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this blog" });
    }


    await blog.deleteOne();

    return res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    console.error("❌ Delete Blog Error:", error);
    return res.status(500).json({
      message: "Error deleting blog",
      error: error.message,
    });
  }
};
