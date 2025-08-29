const createOrder = async (req, res) => {
  try {
    const { userId, cartItems, totalAmount } = req.body;
    const id = userId || req.user?.id;

    if (!id) {
      return res.status(400).json({ success: false, error: 'User ID is missing' });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ success: false, error: 'Cart items are required' });
    }

    if (!totalAmount || totalAmount <= 0) {
      return res.status(400).json({ success: false, error: 'Total amount must be greater than zero' });
    }

    // Insert order
    const [orderResult] = await db.query(
      'INSERT INTO orders (user_id, total_amount) VALUES (?, ?)',
      [id, totalAmount]
    );
    // const orderId = orderResult.insertId;

    // // Prepare order_items insert
    // const orderItems = cartItems.map(item => [
    //   orderId,
    //   item.productId,
    //   item.quantity,
    //   item.price
    // ]);

    // // Bulk insert order_items
    await db.query(
      'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?',
      [orderItems]
    );

    // // Clear user's cart
    // await db.query('DELETE FROM cart WHERE user_id = ?', [id]);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      // orderId,
      totalAmount
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};
