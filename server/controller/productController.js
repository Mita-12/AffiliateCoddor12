// routes/productRoute.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../db');
const { log } = require('console');


// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     const uploadPath = path.join(__dirname, '../uploads/');
//     if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);
//     cb(null, uploadPath);
//   },
//   filename: function (req, file, cb) {
//     const uniqueName = Date.now();
//     cb(null, uniqueName);
//   }
// });
// const upload = multer({ storage: storage });




// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, 'upload/'),
//   filename: (req, file, cb) => cb(null, `${Date.now()}${path.extname(file.originalname)}`)
// });

// const upload = multer({ storage: storage });



// exports.uploadProduct = async (req, res) => {
//   const {
//     productName,
//     productDescription,
//     productPrice,
//     productCategory,
//     productRating
//   } = req.body;

//   const productImage = req.file ? `${req.file.filename}` : null;

//   try {
   
//     if (!productName || !productDescription || !productPrice || !productCategory) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields: productName, productDescription, productPrice, or productCategory"
//       });
//     }

//     const [result] = await db.query(
//       `INSERT INTO products 
//         (productName, productDescription, productPrice, productCategory, productImage, productRating, created_at, updated_at) 
//        VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())`,
//       [
//         productName,
//         productDescription,
//         productPrice,
//         productCategory,
//         productImage,
//         productRating || null
//       ]
//     );

//     res.status(201).json({
//       success: true,
//       message: "Product created successfully",
//       productId: result.insertId
//     });

//   } catch (err) {
//     console.error("Create Product Error:", err);
//     res.status(500).json({ success: false, error: "Internal server error" });
//   }
// };


// exports.uploadProduct = async (req, res) => {
//   try {
//     const {
//       productName,
//       productTitle,
//       productDescription,
//       productPrice,
//       productCategory,
//       topFeatures,
//       requirements
//     } = req.body;

//     if (!productName || !productDescription || !productPrice || !productCategory) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields: productName, productDescription, productPrice, or productCategory"
//       });
//     }

//     const productImage = req.files?.productImage?.[0]?.filename || null;
//     const platformScreenShots = req.files?.platformScreenShots?.map(file => file.filename) || [];

//     const [result] = await db.query(
//       `INSERT INTO products 
//         (productName, productTitle, productDescription, productPrice, productCategory, productImage, topFeatures, requirements, platformScreenShots, created_at, updated_at) 
//        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
//       [
//         productName,
//         productTitle || '',
//         productDescription,
//         productPrice,
//         productCategory,
//         productImage,
//         topFeatures || '',
//         requirements || '',
//         JSON.stringify(platformScreenShots)
//       ]
//     );

//     res.status(201).json({
//       success: true,
//       message: "Product created successfully",
//       productId: result.insertId
//     });

//   } catch (err) {
//     console.error("Create Product Error:", err);
//     res.status(500).json({ success: false, error: "Internal server error" });
//   }
// };

// exports.uploadProduct = async (req, res) => {
//   try {
//     const {
//       productName,
//       productTitle,
//       productDescription,
//       productPrice,
//       productCategory,
//       topFeatures,
//       requirements
//     } = req.body;

//     if (!productName || !productDescription || !productPrice || !productCategory) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields: productName, productDescription, productPrice, or productCategory"
//       });
//     }

//     const productImage = req.files?.productImage?.[0]?.filename || null;
//     const platformScreenShots = req.files?.platformScreenShots?.map(file => file.filename) || [];
//     const projectZipFile = req.files?.projectZipFile?.[0]?.filename || null;

//     if (!productImage || !projectZipFile) {
//       return res.status(400).json({
//         success: false,
//         message: "Product image and ZIP file are required"
//       });
//     }

//     const [result] = await db.query(
//       `INSERT INTO products 
//         (productName, productTitle, productDescription, productPrice, productCategory,
//          productImage, topFeatures, requirements, platformScreenShots, projectZipFile, created_at, updated_at)
//        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
//       [
//         productName,
//         productTitle || '',
//         productDescription,
//         productPrice,
//         productCategory,
//         productImage,
//         topFeatures || '',
//         requirements || '',
//         JSON.stringify(platformScreenShots),
//         projectZipFile
//       ]
//     );

//     res.status(201).json({
//       success: true,
//       message: "Product created successfully",
//       productId: result.insertId
//     });

//   } catch (err) {
//     console.error("Upload Product Error:", err);
//     res.status(500).json({ success: false, message: "Internal server error" });
//   }
// };



exports.uploadProduct = async (req, res) => {
  try {
    const {
      productName,
      productTitle,
      productDescription,
      productPrice,
      productCategory,
      topFeatures,
      keywords,
      requirements,
      sellerId, // <-- include sellerId
    } = req.body;

    if (!productName || !productDescription || !productPrice || !productCategory || !sellerId) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: productName, productDescription, productPrice, productCategory, or sellerId",
      });
    }

    const productImage = req.files?.productImage?.[0]?.filename || null;
    const platformScreenShots = req.files?.platformScreenShots?.map(file => file.filename) || [];
    const projectZipFile = req.files?.projectZipFile?.[0]?.filename || null;

    if (!productImage || !projectZipFile) {
      return res.status(400).json({
        success: false,
        message: "Product image and ZIP file are required",
      });
    }

    const [result] = await db.query(
      `INSERT INTO products 
        (sellerId, productName, productTitle, productDescription, productPrice, productCategory,
         productImage, topFeatures,keywords, requirements, platformScreenShots, projectZipFile, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [
        sellerId,
        productName,
        productTitle || '',
        productDescription,
        productPrice,
        productCategory,
        productImage,
        topFeatures || '',
        keywords || '',
        requirements || '',
        JSON.stringify(platformScreenShots),
        projectZipFile,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      productId: result.insertId,
    });

  } catch (err) {
    console.error("Upload Product Error:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};


exports.getProducts = async (req, res) => {
  const {id} = req.params
  try {
    const [products] = await db.query(`
      SELECT 
        id, 
        productName, 
        productDescription, 
        productPrice, 
        productCategory, 
        productImage, 
        productRating, 
        platformScreenShots,
         topFeatures, 
         requirements,
        created_at, 
        updated_at 
      FROM products
      ORDER BY created_at DESC
    `);

    res.status(200).json({
      success: true,
      products: products
    });

  } catch (err) {
    console.error("Get Products Error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

exports.getProductById = async (req, res) => {
  const { id } = req.params;

  try {
    const [product] = await db.query(
      `SELECT 
        id, 
        productName, 
        productDescription, 
        productPrice, 
        productCategory, 
        productImage, 
        productRating, 
        platformScreenShots,
        topFeatures, 
        requirements,
        created_at, 
        updated_at 
       FROM products
       WHERE id = ?
       `,
      [id]
    );

    if (product.length === 0) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, product: product[0] });

  } catch (err) {
    console.error("Get Product By ID Error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

exports.getSellerProduct = async (req, res) => {
  
  const { id } = req.params;
  console.log('Request ID:', id);
  const sellerId = req.user?.id || id; // Use authenticated user ID or provided ID
   log('Seller ID:', sellerId);

  if (!sellerId) {
    return res.status(400).json({ success: false, message: "Seller ID is required" });
  }
  try {
    const [products] = await db.query(
      `SELECT 
        sellerId, 
        id,
        productName, 
        productDescription, 
        productPrice, 
        productCategory, 
        productImage, 
        productRating, 
        platformScreenShots,
        topFeatures, 
        requirements,
        created_at, 
        updated_at 
       FROM products
       WHERE sellerId = ?
       `,
      [sellerId]
    );
console.log(products);

    if (products.length === 0) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({
      success: true,
      products: products
    }); 
    // res.status(200).json({ success: true, product: rows[0] });

  } catch (err) {
    console.error("Get Product By ID Error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
   
    const [rows] = await db.query("SELECT productImage FROM products WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const productImage = rows[0].productImage;

    await db.query("DELETE FROM products WHERE id = ?", [id]);

    
    if (productImage) {
      const imagePath = path.join(__dirname, "../uploads", productImage);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    res.status(200).json({ success: true, message: "Product deleted successfully" });

  } catch (error) {
    console.error("Delete Product Error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

exports.getUploadHistory = async (req, res) => {
  const id = req.user.id;

  try {
    const [uploads] = await db.query(
      `SELECT id, productName, productPrice, updated_at
       FROM products 
       WHERE id = ? 
       ORDER BY updated_at DESC`,
      [id]
    );

    res.status(200).json({ success: true, uploads });
  } catch (error) {
    console.error("Get Upload History Error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

exports.getProductCount = async (req, res) => {
  try {
    const [rows] = await db.query(`SELECT COUNT(*) AS totalProducts FROM products`);
    res.json({ success: true, totalProducts: rows[0].totalProducts });
  } catch (error) {
    console.error("Get Product Count Error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

exports.getProductsByCategory = async (req, res) => {
  const { category } = req.params;

  try {
    const [products] = await db.query(
      "SELECT * FROM products WHERE productCategory = ?",
      [category]
    );

    res.json({
      success: true,
      products,
    });
  } catch (err) {
    console.error("Error fetching category products", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.addToWishlist = async (req, res) => {
  let connection;
  try {
    const { product_id } = req.body;
    const user_id = req.user?.id || req.body.user_id; // Support both authenticated and unauthenticated
    
    if (!user_id) {
      return res.status(401).json({ 
        success: false,
        error: "User identification required" 
      });
    }

    if (!product_id || isNaN(product_id)) {
      return res.status(400).json({ 
        success: false,
        error: "Valid product ID is required" 
      });
    }

    connection = await db.getConnection();

    // Check if product exists
    const [product] = await connection.query(
      "SELECT id FROM products WHERE id = ?", 
      [product_id]
    );
    
    if (product.length === 0) {
      return res.status(404).json({ 
        success: false,
        error: "Product not found" 
      });
    }
    
    // Check if already in wishlist
    const [existing] = await connection.query(
      "SELECT id FROM wishlist WHERE user_id = ? AND product_id = ?",
      [user_id, product_id]
    );

    if (existing.length > 0) {
      return res.status(200).json({ 
        success: true,
        message: "Product already in wishlist",
        wishlist_id: existing[0].id
      });
    }

    // Add to wishlist
    const [result] = await connection.query(
      "INSERT INTO wishlist (user_id, product_id, created_at) VALUES (?, ?, NOW())",
      [user_id, product_id]
    );
    
    res.status(201).json({ 
      success: true,
      message: "Product added to wishlist",
      data: {
        wishlist_id: result.insertId,
        product_id: parseInt(product_id),
        user_id: user_id
      }
    });
  } catch (err) {
    console.error("Wishlist error:", err);
    res.status(500).json({ 
      success: false,
      error: "Internal server error",
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  } finally {
    if (connection) connection.release();
  }
}; 
