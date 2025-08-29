const pool = require('../db'); // assuming you're using mysql2/promise pool

// GET all blog posts
exports.getAllPosts = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM blog_posts ORDER BY created_at DESC');
    res.status(200).json(rows);
  } catch (err) {
    console.error('Error fetching posts:', err);
    res.status(500).json({ message: 'Server Error' });
  }
};

// POST a new blog post
exports.createPost = async (req, res) => {
  const { title, content, author, image } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO blog_posts (title, content, author, image) VALUES (?, ?, ?, ?)',
      [title, content, author || 'Anonymous', image || null]
    );

    const newPost = {
      id: result.insertId,
      title,
      content,
      author: author || 'Anonymous',
      image: image || null,
      created_at: new Date(),
    };

    res.status(201).json(newPost);
  } catch (err) {
    console.error('Error creating post:', err);
    res.status(500).json({ message: 'Server Error' });
  }
};

// DELETE a blog post by ID
exports.deletePost = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM blog_posts WHERE id = ?', [id]);
    res.status(200).json({ message: 'Post deleted successfully' });
  } catch (err) {
    console.error('Error deleting post:', err);
    res.status(500).json({ message: 'Server Error' });
  }
};
