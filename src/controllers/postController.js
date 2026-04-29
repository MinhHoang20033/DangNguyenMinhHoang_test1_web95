const mongoose = require('mongoose');
const Post = require('../models/Post');
const User = require('../models/User');

const createPost = async (req, res, next) => {
  try {
    const { userId, content } = req.body;

    if (!userId || !content) {
      return res.status(400).json({ message: 'userId and content are required' });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: 'userId is invalid' });
    }

    if (userId !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only create your own post' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'user does not exist' });
    }

    const post = await Post.create({ userId, content });

    res.status(201).json({
      message: 'Create post successfully',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'post id is invalid' });
    }

    if (!content) {
      return res.status(400).json({ message: 'content is required' });
    }

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({ message: 'post does not exist' });
    }

    if (post.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only update your own post' });
    }

    post.content = content;
    await post.save();

    res.json({
      message: 'Update post successfully',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPost,
  updatePost,
};
