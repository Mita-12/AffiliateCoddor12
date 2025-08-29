
// const db = require('../db');
// const { auth } = require('../middleware/auth'); 



// const { addToDownloads } = require('./downloadController');



// // const createOrder = async (req, res) => {
// //   console.log(req.body);
// //   try {
// //     const { id, cartItems, totalAmount } = req.body;
// //     const id = userId || req.user?.id;
// //     console.log(req.body);
    

// //     if (!id) {
// //       return res.status(400).json({ success: false, error: 'User ID is missing' });
// //     }

// //     if (!cartItems || cartItems.length === 0) {
// //       return res.status(400).json({ success: false, error: 'Cart items are required' });
// //     }

// //     if (!totalAmount || totalAmount <= 0) {
// //       return res.status(400).json({ success: false, error: 'Total amount must be greater than zero' });
// //     }

// //     // Insert each product in the cart as a separate row in the orders table
// //     for (const item of cartItems) {
// //       await db.query(
// //         'INSERT INTO orders (user_id, productId, productPrice, total_amount, status, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
// //         [id, item.productId, item.price, totalAmount, 'pending']
// //       );
// //     }

// //     // Clear user's cart
// //     await db.query('DELETE FROM cart WHERE user_id = ?', [id]);

// //     res.status(201).json({
// //       success: true,
// //       message: 'Order(s) created successfully',
// //       totalAmount,
// //     });
// //   } catch (error) {
// //     console.error('Error creating order:', error);
// //     res.status(500).json({
// //       success: false,
// //       error: 'Internal server error'
// //     });
// //   }
// // };


// // const getUserOrders = async (req, res) => {
// //   try {
// //     const userId = req.user.id;

// //     const [orders] = await db.query(
// //       `SELECT o.id AS orderId, o.total_amount AS totalAmount, o.created_at AS orderDate,
// //               oi.product_id AS productId, oi.quantity, oi.price
// //        FROM orders o
// //        JOIN order_items oi ON o.id = oi.order_id
// //        WHERE o.user_id = ?
// //        ORDER BY o.created_at DESC`,
// //       [userId]
// //     );

// //     if (orders.length === 0) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'No orders found for this user'
// //       });
// //     }

// //     const groupedOrders = {};
// //     for (const order of orders) {
// //       if (!groupedOrders[order.orderId]) {
// //         groupedOrders[order.orderId] = {
// //           orderId: order.orderId,
// //           totalAmount: order.totalAmount,
// //           orderDate: order.orderDate,
// //           items: []
// //         };
// //       }
// //       groupedOrders[order.orderId].items.push({
// //         productId: order.productId,
// //         quantity: order.quantity,
// //         price: order.price
// //       });
// //     }

// //     res.json({
// //       success: true,
// //       data: Object.values(groupedOrders)
// //     });
// //   } catch (error) {
// //     console.error('Error fetching user orders:', error);
// //     res.status(500).json({
// //       success: false,
// //       error: 'Internal server error'
// //     });
// //   }
// // };


// // const createOrder = async (req, res) => {
// //    console.log("Incoming body:", req.body);

// //   try {
// //     const { userId, cartItems, totalAmount } = req.body; // Using id directly

// //     // const userId = id || req.user?.id; // fallback to req.user?.id if not provided
// //      console.log(userId);
     
// //     if (!userId) {
// //       return res.status(400).json({ success: false, error: 'User ID is missing' });
// //     }

// //     if (!cartItems || cartItems.length === 0) {
// //       return res.status(400).json({ success: false, error: 'Cart items are required' });
// //     }

// //     if (!totalAmount || totalAmount <= 0) {
// //       return res.status(400).json({ success: false, error: 'Total amount must be greater than zero' });
// //     }

// //     // Insert each product in the cart as a separate row in the orders table
// //     for (const item of cartItems) {
// //       await db.query(
// //         'INSERT INTO orders (user_id, productId, productPrice, total_amount, status, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
// //         [userId, item.productId, item.price, totalAmount, 'pending']
// //       );
// //     }

// //     // Clear user's cart
// //     await db.query('DELETE FROM cart WHERE user_id = ?', [userId]);

// //     res.status(201).json({
// //       success: true,
// //       message: 'Order(s) created successfully',
// //       totalAmount,
// //     });
// //   } catch (error) {
// //     console.error('Error creating order:', error);
// //     res.status(500).json({
// //       success: false,
// //       error: 'Internal server error',
// //     });
// //   }
// // };

// const createOrder = async (req, res) => {
//   console.log("Incoming body:", req.body);

//   try {
//     const { userId, cartItems, totalAmount } = req.body;

//     if (!userId) {
//       return res.status(400).json({ success: false, error: 'User ID is missing' });
//     }

//     if (!cartItems || cartItems.length === 0) {
//       return res.status(400).json({ success: false, error: 'Cart items are required' });
//     }

//     if (!totalAmount || totalAmount <= 0) {
//       return res.status(400).json({ success: false, error: 'Total amount must be greater than zero' });
//     }

//     for (const item of cartItems) {
//       // Fetch productName from DB
//       const [[productRow]] = await db.query('SELECT productName FROM products WHERE id = ?', [item.productId]);
//       const productName = productRow?.productName || 'Unknown Product';

//       await db.query(
//         'INSERT INTO orders (user_id, productId, productName, productPrice, total_amount, status, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())',
//         [userId, item.productId, productName, item.price, totalAmount, 'pending']
//       );
//     }
 
    
//     await db.query('DELETE FROM cart WHERE user_id = ?', [userId]);

//     res.status(201).json({
//       success: true,
//       message: 'Order(s) created successfully',
//       totalAmount,
//     });
//   } catch (error) {
//     console.error('Error creating order:', error);
//     res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//     });
//   }
// };


// // const getUserOrders = async (req, res) => {
// //   try {
// //     const userId = req.user?.id || req.body?.userId || req.params?.userId;

// //     if (!userId) {
// //       return res.status(400).json({ success: false, message: 'User ID is required' });
// //     }

// //     const [orders] = await db.query(
// //       `SELECT id AS orderId, productId, productPrice,productName, total_amount AS totalAmount, status, createdAt AS orderDate
// //        FROM orders
// //        WHERE user_id = ?
// //        ORDER BY createdAt DESC`,
// //       [userId]
// //     );

// //     if (orders.length === 0) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'No orders found for this user',
// //       });
// //     }

// //     // Grouping logic
// //     const grouped = {};
// //     for (const order of orders) {
// //       const key = `${order.orderDate}-${order.totalAmount}`;
// //       if (!grouped[key]) {
// //         grouped[key] = {
// //           totalAmount: order.totalAmount,
// //           orderDate: order.orderDate,
// //           status: order.status,
// //           items: [],
// //         };
// //       }
// //       grouped[key].items.push({
// //         productId: order.productId,
// //         price: order.productPrice,
// //       });
// //     }

// //     res.json({
// //       success: true,
// //       data: Object.values(grouped),
// //     });

// //   } catch (error) {
// //     console.error('Error fetching user orders:', error);
// //     res.status(500).json({
// //       success: false,
// //       error: 'Internal server error',
// //     });
// //   }
// // };
// const getUserOrders = async (req, res) => {
//   try {
//     const userId = req.user?.id || req.body?.userId || req.params?.userId;

//     if (!userId) {
//       return res.status(400).json({ success: false, message: 'User ID is required' });
//     }

//     const [orders] = await db.query(
//       `SELECT id AS orderId, productId, productPrice, productName, total_amount AS totalAmount, status, createdAt AS orderDate
//        FROM orders
//        WHERE user_id = ?
//        ORDER BY createdAt DESC`,
//       [userId]
//     );

//     if (orders.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: 'No orders found for this user',
//       });
//     }

//     const grouped = {};
//     for (const order of orders) {
//       const key = `${order.orderDate}-${order.totalAmount}`;
//       if (!grouped[key]) {
//         grouped[key] = {
//           totalAmount: order.totalAmount,
//           orderDate: order.orderDate,
//           status: order.status,
//           items: [],
//         };
//       }

//       grouped[key].items.push({
//         productId: order.productId,
//         productName: order.productName, // ✅ added
//         price: order.productPrice,
//       });
//     }

//     res.json({
//       success: true,
//       data: Object.values(grouped),
//     });

//   } catch (error) {
//     console.error('Error fetching user orders:', error);
//     res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//     });
//   }
// };


// module.exports = {
//   createOrder,
//   getUserOrders
// };

const db = require('../db');
const { addToDownloads } = require('./downloadController'); // helper to insert into downloads


const createOrder = async (req, res) => {
  console.log("Incoming body:", req.body);
const paymentMethod = req.body.paymentMethod || 'default'; // Default payment method if not provided
  try {
    const { userId, cartItems, totalAmount } = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, error: 'User ID is missing' });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ success: false, error: 'Cart items are required' });
    }

    if (!totalAmount || totalAmount <= 0) {
      return res.status(400).json({ success: false, error: 'Total amount must be greater than zero' });
    }

    // Insert orders and add to downloads
    for (const item of cartItems) {
      const [[productRow]] = await db.query('SELECT productName FROM products WHERE id = ?', [item.productId]);
      const productName = productRow?.productName || 'Unknown Product';

      const [orderResult] = await db.query(
        `INSERT INTO orders 
         (user_id, productId, productName, productPrice, total_amount, status, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [userId, item.productId, productName, item.price, totalAmount, 'confirmed']
      );

      const orderId = orderResult.insertId;
       
      // into transaction table 
      await db.query(
        `INSERT INTO transactions 
         (order_id, user_id, amount, payment_method, status, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, NOW(), NOW())`,
        [orderId, userId, totalAmount, paymentMethod, 'completed']
      );

      // ✅ Insert into downloads table after order confirmation
      await addToDownloads(orderId, item.productId);
    }

    // Clear user's cart
    await db.query('DELETE FROM cart WHERE user_id = ?', [userId]);

    res.status(201).json({
      success: true,
      message: 'Order(s) placed and added to downloads',
      totalAmount,
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};



const getUserOrders = async (req, res) => {
  try {
    const userId = req.user?.id || req.body?.userId || req.params?.userId;

    if (!userId) {
      return res.status(400).json({ success: false, message: 'User ID is required' });
    }

    const [orders] = await db.query(
      `SELECT id AS orderId, productId, productPrice, productName, total_amount AS totalAmount, status, createdAt AS orderDate
       FROM orders
       WHERE user_id = ?
       ORDER BY createdAt DESC`,
      [userId]
    );

    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No orders found for this user',
      });
    }

    const grouped = {};
    for (const order of orders) {
      const key = `${order.orderDate}-${order.totalAmount}`;
      if (!grouped[key]) {
        grouped[key] = {
          totalAmount: order.totalAmount,
          orderDate: order.orderDate,
          status: order.status,
          items: [],
        };
      }

      grouped[key].items.push({
        productId: order.productId,
        productName: order.productName,
        price: order.productPrice,
      });
    }

    res.json({
      success: true,
      data: Object.values(grouped),
    });

  } catch (error) {
    console.error('Error fetching user orders:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};


const getAllOrders = async (req, res) => {
  try {
    const [orders] = await db.query(
      `SELECT 
         id AS orderId,
         user_id AS userId,
         productId,
         productName,
         productPrice,
         total_amount AS totalAmount,
         status,
         createdAt AS orderDate
       FROM orders
       ORDER BY createdAt DESC`
    );

    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No orders found',
      });
    }

    // Group orders by orderId (optional)
    const grouped = {};
    for (const order of orders) {
      if (!grouped[order.orderId]) {
        grouped[order.orderId] = {
          orderId: order.orderId,
          userId: order.userId,
           productName:order.productName,
          totalAmount: order.totalAmount,
          status: order.status,
          orderDate: order.orderDate,
          items: [],
        };
      }

      grouped[order.orderId].items.push({
        productId: order.productId,
        productName: order.productName,
        price: order.productPrice,
      });
    }

    res.json({
      success: true,
      orders: Object.values(grouped),
    });

  } catch (error) {
    console.error('Error fetching all orders:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};


module.exports = {
  createOrder,
  getUserOrders,getAllOrders
};


