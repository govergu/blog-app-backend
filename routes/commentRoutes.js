const express = require("express");
const { authMiddleware } = require("../middlewares/authMiddleware");
const {
  addComment,
  getCommentByPost,
  deleteComment,
} = require("../controllers/commentController");

const router = express.Router();

router.post("/addcomment/:postId", authMiddleware, addComment);
router.get("/getcomments/:postId", getCommentByPost);
router.delete("/deletecomment/:commentId", authMiddleware, deleteComment);

module.exports = router;
