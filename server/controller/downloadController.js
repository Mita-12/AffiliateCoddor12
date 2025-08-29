


const db = require('../db');

// exports.getDownloadsByUser = (req, res) => {
//   const userId = req.params.userId;
//   const query = `
//     SELECT 
//       d.id AS downloadId,
//       d.purchaseDate,
//       d.rating, 
//       d.support,
//       d.projectZipFile,
//       d.productTitle
//     FROM downloads d
//     JOIN products p ON d.productId = p.id
//     JOIN orders o ON d.order_id = o.id
//     WHERE o.user_id = ? AND o.status = 'confirmed'
//     ORDER BY d.purchaseDate DESC
//   `;

//   db.query(query, [userId], (err, results) => {
//     if (err) {
//       console.error('Error fetching downloads:', err);
//       return res.status(500).json({ success: false, error: 'Database error' });
//     }

//     res.json({ success: true, downloads: results });
//   });
// };

exports.getDownloadsByUser = async (req, res) => {
  const userId = req.params.userId;
  const query = `
    SELECT 
      d.id AS downloadId,
      d.purchaseDate,
      d.rating, 
      d.support,
      d.projectZipFile,
      p.productTitle,
      p.productName
    FROM downloads d
    JOIN products p ON d.productId = p.id
    JOIN orders o ON d.order_id = o.id
    WHERE o.user_id = ? AND o.status = 'confirmed'
    ORDER BY d.purchaseDate DESC
  `;

  try {
    const [results] = await db.query(query, [userId]); 
    res.json({ success: true, downloads: results });
  } catch (err) {
    console.error('❌ Error fetching downloads:', err);
    res.status(500).json({ success: false, error: 'Database error' });
  }
};


// exports.getDownloadsByUser = async (req, res) => {
//   const userId = req.params.userId;
//   const query = `
//     SELECT 
//       d.id AS downloadId,
//       d.purchaseDate,
//       d.rating, 
//       d.support,
//       d.projectZipFile,
//       d.productTitle
//     FROM downloads d
//     JOIN products p ON d.productId = p.id
//     JOIN orders o ON d.order_id = o.id
//     WHERE o.user_id = ? AND o.status = 'confirmed'
//     ORDER BY d.purchaseDate DESC
//   `;

//   try {
//     const [results] = await db.query(query, [userId]); 
//     res.json({ success: true, downloads: results });
//   } catch (err) {
//     console.error('❌ Error fetching downloads:', err);
//     res.status(500).json({ success: false, error: 'Database error' });
//   }
// };


exports.addToDownloads = async (orderId, productId) => {
  try {
    // Fetch product details
    const [[product]] = await db.query(
      `SELECT productTitle, projectZipFile  FROM products WHERE id = ?`,
      [productId]
    );

    if (!product) throw new Error('Product not found');

    await db.query(
      `INSERT INTO downloads 
        (productTitle, productId, order_id, support, rating, purchaseDate,  projectZipFile)
       VALUES (?, ?, ?,  ?, NOW(), ?, ?)`,
      [
        product.productTitle,
        productId,
        orderId,
        '3 months of support remaining. Extend now.',
        '★★★★★',
        // product.version || '1.0.0',
        product.projectZipFile
      ]
    );
  } catch (err) {
    console.error('Error inserting into downloads:', err);
    throw err;
  }
};

