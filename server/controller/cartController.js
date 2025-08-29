const db = require("../db");

const cartController = {
  // Add item to cart
  addToCart: async (req, res) => {
    try {
      const { product_id, quantity = 1 } = req.body;
      console.log(req.body);
      
      const user_id = req.user.id; // Get from authentication middleware

      if (!product_id) {
        return res.status(400).json({ 
          success: false, 
          error: "Product ID is required" 
        });
      }

      // Check if product exists
      const [product] = await db.query(
        "SELECT id, productPrice FROM products WHERE id = ?",
        [product_id]
      );

      if (product.length === 0) {
        return res.status(404).json({
          success: false,
          error: "Product not found"
        });
      }

      // Check if already in cart
      const [existing] = await db.query(
        "SELECT id, quantity FROM cart WHERE user_id = ? AND product_id = ?",
        [user_id, product_id]
      );

      if (existing.length > 0) {
        // Update quantity
        const newQuantity = existing[0].quantity + quantity;
        await db.query(
          "UPDATE cart SET quantity = ? WHERE id = ?",
          [newQuantity, existing[0].id]
        );
        
        return res.json({
          success: true,
          message: "Cart quantity updated",
          cart_id: existing[0].id,
          quantity: newQuantity
        });
      }

      // Add new item
      const [result] = await db.query(
        "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)",
        [user_id, product_id, quantity]
      );

      res.status(201).json({
        success: true,
        message: "Product added to cart",
        cart_id: result.insertId
      });

    } catch (err) {
      console.error("Add to cart error:", err);
      res.status(500).json({ 
        success: false, 
        error: "Failed to add to cart"
      });
    }
  },

  // Get cart items
  getCartItems: async (req, res) => {
    try {
      const user_id = req.user.id; 

      const [items] = await db.query(`
        SELECT 
          c.id AS cart_id,
          p.id AS product_id,
          p.productName AS product_name,
          p.productPrice AS product_price,
          p.productImage AS product_image,
          c.quantity,
          (p.productPrice * c.quantity) AS total_price
        FROM cart c
        JOIN products p ON c.product_id = p.id
        WHERE c.user_id = ?
      `, [user_id]);

      const cartTotal = items.reduce((sum, item) => sum + item.total_price, 0);

      res.json({
        success: true,
        data: {
          items: items.map(item => ({
            ...item,
            product_price: Number(item.product_price),
            total_price: Number(item.total_price),
            quantity: Number(item.quantity)
          })),
          cart_total: cartTotal
        }
      });

    } catch (err) {
      console.error("Get cart error:", err);
      res.status(500).json({ 
        success: false, 
        error: "Failed to fetch cart items"
      });
    }
  },

  // Remove item from cart
  removeFromCart: async (req, res) => {
    try {
      const { cart_id } = req.body;
      const user_id = req.user.id;

      const [result] = await db.query(
        "DELETE FROM cart WHERE id = ? AND user_id = ?",
        [cart_id, user_id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ 
          success: false, 
          error: "Item not found in cart" 
        });
      }

      res.json({ 
        success: true, 
        message: "Item removed from cart"
      });

    } catch (err) {
      console.error("Remove from cart error:", err);
      res.status(500).json({ 
        success: false, 
        error: "Failed to remove from cart"
      });
    }
  },

  // Update quantity
  updateCartQuantity: async (req, res) => {
    try {
      const { cart_id, quantity } = req.body;
      const user_id = req.user.id;

      if (quantity < 1) {
        return res.status(400).json({ 
          success: false, 
          error: "Quantity must be at least 1" 
        });
      }

      const [result] = await db.query(
        "UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?",
        [quantity, cart_id, user_id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ 
          success: false, 
          error: "Item not found in cart" 
        });
      }

      res.json({ 
        success: true, 
        message: "Quantity updated",
        newQuantity: quantity
      });

    } catch (err) {
      console.error("Update cart error:", err);
      res.status(500).json({ 
        success: false, 
        error: "Failed to update quantity"
      });
    }
  },

  // Checkout
  
};

module.exports = cartController;