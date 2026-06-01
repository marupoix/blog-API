const express = require("express");
const blogController = require("../controllers/blog");
const { verify, verifyAdmin } = require("../auth");
const router = express.Router();

router.post("/addBlog", verify, verifyAdmin, blogController.addBlog);

router.patch("/updateBlog/:id", verify, verifyAdmin, blogController.updateBlog);

router.delete("/deleteBlog/:id", verify, verifyAdmin, blogController.deleteBlog);

router.get("/getBlogs", verify, blogController.getBlogs);

router.get("/getBlog/:id", verify, blogController.getBlog);

router.patch("/addComment/:id", verify, blogController.addComment);

router.get("/getComments/:id", blogController.getComments);

module.exports = router;
