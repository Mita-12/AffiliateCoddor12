const pool = require("../db");



exports.getSellerProfile = async (req, res) => {
  const { id } = req.params;

  try {
    const [user] = await pool.query("SELECT id, name, email,  profilePhoto, role FROM users WHERE id = ?", [id]);

    if (!user.length) return res.status(404).json({ message: "User not found" });

    const profileData = {
      id: user[0].id,
      name: user[0].name,
      email: user[0].email,
    //   businessName: user[0].businessName,
      profilePhoto: user[0].profilePhoto,
      role: user[0].role,
      joinedDate: user[0].createdAt,
      earnings: 5450.00, // example static data
      rating: 4.9,        // example static data
      reviews: 128
    };

    res.json(profileData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
//apply coupon

exports.applyCouponRequestController = async (req, res) => {
  const {id, couponCode } = req.body;

  if ( !couponCode ) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  
      try {


        // // 1. Check if product belongs to seller
        // const [product] = await db.query(
        //   "SELECT * FROM products WHERE id = ? AND seller_id = ?",
        //   [productId, sellerId]
        // );

        // if (!product.length) {
        //   return res.status(403).json({ message: "Unauthorized product access" });
        // }

        // // 2. Check for existing request
        // const [existing] = await db.query(
        //   "SELECT * FROM coupon_requests WHERE seller_id = ? AND product_id = ? AND coupon_code = ? AND status = 'pending'",
        //   [sellerId, productId, couponCode]
        // );

        // if (existing.length > 0) {
        //   return res.status(409).json({ message: "Coupon request already submitted and pending approval" });
        // }

        // // 3. Insert new request
        await pool.query(
          "INSERT INTO coupon_requests (id, coupon_code, status) VALUES ( ?, ?, 'pending')",
          [id, couponCode]
        );

        return res.status(200).json({ message: "Coupon request submitted for approval" });
      } catch (err) {
        console.error("Error in apply-coupon-request:", err);
        return res.status(500).json({ message: "Server error" });
      }

    
 }
// // controllers/sellerController.js
// exports.getApprovedCoupons = async (req, res) => {
//   const sellerId = req.params.sellerId;


//   try {
//     const [rows] = await pool.query(
//       "SELECT * FROM coupon_requests WHERE seller_id = ? AND status = 'approved'",
//       [sellerId]
//     );
//     res.json(rows);
//   } catch (err) {
//     console.error("Error fetching approved coupons:", err);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// exports.getRejectedCoupons = async(req, res) =>{
//   const sellerId = req.params.sellerId;

//   try {
//     const [rows] = await pool.query(
//       "SELECT  * FROM coupon_requests WHERE seller_id =? AND status = 'rejected' ",[sellerId]
//     )
//     res.json(rows);

//   } catch (error) {
//     console.error("Error while fetching Rejected coupons:",err)
//     res.status(500).json({message:"Internal server Error "})
//   }
// }

// exports.getSellerPortfolio = async (req, res) => {
//   const sellerId = req.params.id;

//   try {
//     const [products] = await pool.query(
//       `SELECT id, title, image_url AS image, price, total_sales AS sales, rating, category 
//        FROM products 
//        WHERE seller_id = ?`, [sellerId]
//     );

//     res.json(products);
//   } catch (err) {
//     console.error("Error fetching seller portfolio:", err);
//     res.status(500).json({ message: "Failed to fetch portfolio items" });
//   }
// };

// exports.getSellerFollowers = async (req, res) => {
//   const sellerId = req.params.id;

//   try {
//     const [followers] = await pool.query(
//       `SELECT u.id, u.name, u.profilePhoto AS avatar 
//        FROM followers f
//        JOIN users u ON f.user_id = u.id
//        WHERE f.follows_id = ?`, [sellerId]
//     );

//     res.json(followers);
//   } catch (err) {
//     console.error("Error fetching followers:", err);
//     res.status(500).json({ message: "Failed to fetch followers" });
//   }
// };

// exports.getSellerFollowing = async (req, res) => {
//   const sellerId = req.params.id;

//   try {
//     const [following] = await pool.query(
//       `SELECT u.id, u.name, u.profilePhoto AS avatar 
//        FROM followers f
//        JOIN users u ON f.follows_id = u.id
//        WHERE f.user_id = ?`, [sellerId]
//     );

//     res.json(following);
//   } catch (err) {
//     console.error("Error fetching following:", err);
//     res.status(500).json({ message: "Failed to fetch following list" });
//   }
// };

// exports.getSellerSidebarInfo = async (req, res) => {
//   const sellerId = req.params.id;

//   try {
//     // Get the top-selling product for this seller
//     const [[topProduct]] = await pool.query(
//       `SELECT id, title, image_url AS image, total_sales AS sales 
//        FROM products 
//        WHERE seller_id = ? 
//        ORDER BY total_sales DESC 
//        LIMIT 1`, 
//       [sellerId]
//     );

//     // Count how many items this seller has
//     const [[itemCount]] = await pool.query(
//       `SELECT COUNT(*) AS total FROM products WHERE seller_id = ?`, 
//       [sellerId]
//     );

//     res.json({
//       topProduct: topProduct || null,
//       totalItems: itemCount.total || 0,
//       availableForFreelance: true // This can be dynamic later if needed
//     });

//   } catch (err) {
//     console.error("Error fetching sidebar info:", err);
//     res.status(500).json({ message: "Failed to fetch sidebar info" });
//   }
// };





// GET seller profile
// exports.getSellerProfile = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const [user] = await pool.query(
//       "SELECT id, name, email, profilePhoto, role, createdAt FROM users WHERE id = ? AND role = 'seller'", 
//       [id]
//     );

//     if (!user.length) return res.status(404).json({ message: "Seller not found" });

//     const profileData = {
//       id: user[0].id,
//       name: user[0].name,
//       email: user[0].email,
//       profilePhoto: user[0].profilePhoto,
//       role: user[0].role,
//       joinedDate: user[0].createdAt,
//       earnings: 5450.00, // static or calculated later
//       rating: 4.9,        // static or calculated later
//       reviews: 128        // static or from reviews table
//     };

//     res.json(profileData);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// GET seller's portfolio (products)

exports.getSellerPortfolio = async (req, res) => {
  const sellerId = req.params.id;

  try {
    const [products] = await pool.query(
      `SELECT id, title, image_url AS image, price, total_sales AS sales, rating, category 
       FROM products 
       WHERE seller_id = ?`, 
      [sellerId]
    );

    res.json(products);
  } catch (err) {
    console.error("Error fetching seller portfolio:", err);
    res.status(500).json({ message: "Failed to fetch portfolio items" });
  }
};

// GET seller's followers
exports.getSellerFollowers = async (req, res) => {
  const sellerId = req.params.id;

  try {
    const [followers] = await pool.query(
      `SELECT u.id, u.name, u.profilePhoto AS avatar 
       FROM followers f
       JOIN users u ON f.user_id = u.id
       WHERE f.follows_id = ?`, 
      [sellerId]
    );

    res.json(followers);
  } catch (err) {
    console.error("Error fetching followers:", err);
    res.status(500).json({ message: "Failed to fetch followers" });
  }
};

// GET users that seller is following
exports.getSellerFollowing = async (req, res) => {
  const sellerId = req.params.id;

  try {
    const [following] = await pool.query(
      `SELECT u.id, u.name, u.profilePhoto AS avatar 
       FROM followers f
       JOIN users u ON f.follows_id = u.id
       WHERE f.user_id = ?`, 
      [sellerId]
    );

    res.json(following);
  } catch (err) {
    console.error("Error fetching following:", err);
    res.status(500).json({ message: "Failed to fetch following list" });
  }
};

// GET seller's sidebar info (top product + stats)
exports.getSellerSidebarInfo = async (req, res) => {
  const sellerId = req.params.id;

  try {
    const [[topProduct]] = await pool.query(
      `SELECT id, title, image_url AS image, total_sales AS sales 
       FROM products 
       WHERE seller_id = ? 
       ORDER BY total_sales DESC 
       LIMIT 1`, 
      [sellerId]
    );

    const [[itemCount]] = await pool.query(
      `SELECT COUNT(*) AS total FROM products WHERE seller_id = ?`, 
      [sellerId]
    );

    res.json({
      topProduct: topProduct || null,
      totalItems: itemCount.total || 0,
      availableForFreelance: true // or make dynamic if needed
    });
  } catch (err) {
    console.error("Error fetching sidebar info:", err);
    res.status(500).json({ message: "Failed to fetch sidebar info" });
  }
};

// POST apply coupon request
exports.applyCouponRequestController = async (req, res) => {
  const { id, couponCode } = req.body;

  if (!couponCode) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    await pool.query(
      "INSERT INTO coupon_requests (id, coupon_code, status) VALUES (?, ?, 'pending')",
      [id, couponCode]
    );

    return res.status(200).json({ message: "Coupon request submitted for approval" });
  } catch (err) {
    console.error("Error in apply-coupon-request:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// GET approved coupons for seller
exports.getApprovedCoupons = async (req, res) => {
  const sellerId = req.params.sellerId;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM coupon_requests WHERE seller_id = ? AND status = 'approved'", 
      [sellerId]
    );

    res.json(rows);
  } catch (err) {
    console.error("Error fetching approved coupons:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// GET rejected coupons for seller
exports.getRejectedCoupons = async (req, res) => {
  const sellerId = req.params.sellerId;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM coupon_requests WHERE seller_id = ? AND status = 'rejected'", 
      [sellerId]
    );

    res.json(rows);
  } catch (err) {
    console.error("Error fetching rejected coupons:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};


