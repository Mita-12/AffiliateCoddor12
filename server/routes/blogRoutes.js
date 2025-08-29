const express = require('express');
const router = express.Router();
const blogController = require('../controller/blogController');

// GET all posts
router.get('/', blogController.getAllPosts);

// POST new post
router.post('/', blogController.createPost);

// DELETE post by ID
router.delete('/:id', blogController.deletePost);

module.exports = router;
