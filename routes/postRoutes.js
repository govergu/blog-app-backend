const express = require("express");
const { authMiddleware } = require("../middlewares/authMiddleware");
const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  toggleLikePost,
} = require("../controllers/postController");

const router = express.Router();

router.post("/createpost", authMiddleware, createPost);
router.get("/getposts", getPosts);
router.get("/getpost/:id", getPostById);
router.post("/updatepost/:id", authMiddleware, updatePost);
router.delete("/deletepost/:id", authMiddleware, deletePost);
router.patch("/togglelike/:id", authMiddleware, toggleLikePost);

module.exports = router;
