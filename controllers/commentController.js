const Comment = require("../models/comment.models");
const Post = require("../models/post.models");
const mongoose = require("mongoose"); // Add this for ObjectId validation

exports.addComment = async (req, res) => {
  const { postId } = req.params;
  const { text } = req.body;
  const user = req.user?._id;

  if (!mongoose.Types.ObjectId.isValid(postId)) {
    return res.status(400).json({ message: "Invalid Post ID" });
  }

  if (!text) {
    return res.status(400).json({ message: "Comment text is required" });
  }

  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post Not Found" });

    const newComment = await Comment.create({
      text,
      post: postId,
      author: user,
    });

    res.status(200).json(newComment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCommentByPost = async (req, res) => {
  const { postId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(postId)) {
    return res.status(400).json({ message: "Invalid Post ID" });
  }

  try {
    const comments = await Comment.find({ post: postId })
      .populate("author", "username email")
      .sort({ createdAt: -1 });
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteComment = async (req, res) => {
  const { commentId } = req.params;
  const userId = req.user._id;

  try {
    const comment = await Comment.findById(commentId);

    if (!comment) return res.status(400).json({ message: "Comment Not Found" });

    if (comment.author.toString() !== userId.toString()) {
      return res
        .status(404)
        .json({ message: "Not Authorized to delete the comment" });
    }

    await Comment.findByIdAndDelete(commentId);

    res.status(200).json({ message: "Comment Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
