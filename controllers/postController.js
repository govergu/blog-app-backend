const Post = require("../models/post.models");

exports.createPost = async (req, res) => {
  const { title, content } = req.body;
  const author = req.user._id;

  try {
    const newPost = await Post.create({
      title,
      content,
      author,
    });
    res.status(200).json(newPost);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create post", error: error.message });
  }
};

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("author", "username");
    res.status(200).json(posts);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch posts", error: error.message });
  }
};

exports.getPostById = async (req, res) => {
  const { id } = req.params;

  try {
    const post = await Post.findById(id).populate("author", "username");
    if (!post) return res.status(400).json({ message: "Post not Found" });

    res.status(200).json(post);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch post", error: error.message });
  }
};

exports.updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  try {
    const post = await Post.findById(id);

    if (!post) return res.status(404).json({ message: "Post Not Found" });

    if (post.author.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authoized to update the post" });
    }

    post.title = title;
    post.content = content;

    const updatedPost = await post.save();
    res.status(200).json(updatedPost);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to update post", error: error.message });
  }
};
exports.deletePost = async (req, res) => {
  const { id } = req.params;

  try {
    const post = await Post.findById(id);

    if (!post) return res.status(400).json({ message: "Post Not Found" });

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to Delete Post" });
    }

    await Post.findByIdAndDelete(id);

    res.status(200).json({ message: "Post Deleted Successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to delete Post", error: error.message });
  }
};
exports.toggleLikePost = async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;
  try {
    const post = await Post.findById(id);
    if (!post) return res.status(400).json({ message: "Post Not Found" });

    // Defensive check: ensure post.likes is an array. If it's undefined, set it to an empty array.
    if (!post.likes) {
      post.likes = [];
    }

    const likeByUser = post.likes.includes(userId);

    if (likeByUser) {
      post.likes.pull(userId);
    } else {
      post.likes.push(userId);
    }

    const updatedPost = await post.save();

    res.status(200).json(updatedPost);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to toggle like", error: error.message });
  }
};
