const express = require('express');
const { createPost, updatePost } = require('../controllers/postController');
const authenticateByApiKey = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateByApiKey, createPost);
router.put('/:id', authenticateByApiKey, updatePost);
router.patch('/:id', authenticateByApiKey, updatePost);

module.exports = router;
