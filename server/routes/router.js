const express = require("express");
const Router = express.Router();
const db = require("../db");
const authenticate = require("../middleware/auth");
const multer = require('multer');
const path = require('path');
const fs = require('fs');


// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage: storage });

// Import controllers
const productController = require("../controller/productController");
const cartController = require("../controller/cartController");
const wishlistController = require("../controller/wishlistController");

// Test route
// Router.get("/", (req, res) => {
//   res.json({ message: "API is working" });
// });

// Get all users
Router.get("/api/user", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM users");
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      success: false,
      error: "Database error",
      message: err.message
    });
  }
});

// Product routes
// Get all products
Router.get("/api/products", async (req, res) => {
  try {
    const [products] = await db.query(`
      SELECT * FROM products
      ORDER BY created_at DESC
    `);

    console.log(`Found ${products.length} products`); // Debug log

    if (products.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No products found",
        products: []
      });
    }

    res.status(200).json({
      success: true,
      count: products.length,
      products  // Direct array response
    });

  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({
      success: false,
      error: "Internal server error"
    });
  }
});

// Add new product (with file upload)


// Protected route
Router.get("/registeruserdata", authenticate, async (req, res) => {
  try {
    const userId = req.query.userId || req.user.userId;
    const [results] = await db.query(
      'SELECT user_name, email, total_purchase FROM registeruser WHERE user_id = ?',
      [userId]
    );
    
    res.json({ 
      success: true,
      data: results
    });
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user data',
      message: err.message
    });
  }
});



Router.post('/api/wishlist/add', authenticate, wishlistController.addToWishlist);
Router.get('/api/wishlist', authenticate, async (req, res) => {
  try {
    const userId = req.user.id;
    const [items] = await db.query(`
      SELECT 
        w.id AS wishlist_id,
        p.id AS product_id,
        p.productName AS product_name,
        p.productPrice AS product_price,
        p.productImage AS product_image
      FROM wishlist w
      JOIN products p ON w.product_id = p.id
      WHERE w.user_id = ?
    `, [userId]);

    res.json({ success: true, data: items }); // ✅ Correct response structure
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch wishlist" });
  }
});
Router.delete('/api/wishlist/remove', authenticate, wishlistController.removeFromWishlist);
// Cart routes
// Cart routes - fix these in your router file
Router.post("/api/cart/add", authenticate, cartController.addToCart);
Router.get("/api/cart", authenticate, cartController.getCartItems);

Router.put("/api/cart/update", authenticate, cartController.updateCartQuantity);
Router.delete("/api/cart/remove", authenticate, cartController.removeFromCart);
// Router.post("/api/cart/checkout", authenticate, cartController.checkout);

// Checkout route
Router.post('/api/cart/checkout', async (req, res) => {
  try {
    const { user_id } = req.body;    
    res.json({
      success: true,
      orderId: '12345',
      totalAmount: 99.99
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = Router;