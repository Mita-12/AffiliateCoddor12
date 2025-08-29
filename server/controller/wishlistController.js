const db = require("../db");


exports.addToWishlist = async (req, res) => {
  try {
    const { product_id } = req.body;
    const user_id = req.user.id;

    if (!product_id) {
      return res.status(400).json({
        success: false,
        error: "Product ID is required"
      });
    }

    // Check if product exists
    const [product] = await db.query(
      "SELECT id FROM products WHERE id = ?",
      [product_id]
    );

    if (!product.length) {
      return res.status(404).json({
        success: false,
        error: "Product not found"
      });
    }

    // Check if already in wishlist
    const [existing] = await db.query(
      "SELECT id FROM wishlist WHERE user_id = ? AND product_id = ?",
      [user_id, product_id]
    );

    if (existing.length > 0) {
      return res.status(200).json({
        success: true,
        message: "Product already in wishlist",
        data: existing[0] // Return the existing item
      });
    }

    // Add to wishlist
    const [result] = await db.query(
      "INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)",
      [user_id, product_id]
    );

    res.status(201).json({
      success: true,
      message: "Product added to wishlist",
      data: {
        id: result.insertId,
        user_id,
        product_id
      }
    });

  } catch (err) {
    console.error("Wishlist error:", err);
    res.status(500).json({
      success: false,
      error: "Failed to add to wishlist"
    });
  }
};

exports.getWishlist = async (req, res) => {
  try {
    const user_id = req.user.id;

    const [items] = await db.query(`
      SELECT 
        w.id,
        p.id AS product_id,
        p.productName,
        p.productDescription,
        p.productPrice,
        p.productImage
      FROM wishlist w
      JOIN products p ON w.product_id = p.id
      WHERE w.user_id = ?
    `, [user_id]);

    res.json({
      success: true,
      data: items // Consistent data structure
    });

  } catch (err) {
    console.error("Wishlist error:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch wishlist"
    });
  }
};

exports.removeFromWishlist = async (req, res) => {
  try {
    const { product_id } = req.body;
    const user_id = req.user.id;

    if (!product_id) {
      return res.status(400).json({
        success: false,
        error: "Product ID is required"
      });
    }

    const [result] = await db.query(
      "DELETE FROM wishlist WHERE product_id = ? AND user_id = ?",
      [product_id, user_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        error: "Item not found in wishlist"
      });
    }

    res.json({
      success: true,
      message: "Item removed from wishlist",
      data: { product_id }
    });

  } catch (err) {
    console.error("Wishlist error:", err);
    res.status(500).json({
      success: false,
      error: "Failed to remove from wishlist"
    });
  }
};