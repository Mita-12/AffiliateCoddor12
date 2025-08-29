const db = require('../db');

// Get all categories
exports.getAllCategories = async (req, res) => {
  try {
    const [categories] = await db.query('SELECT productCategory FROM products');
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};

// Create a new campaign
exports.createCampaign = async (req, res) => {
  console.log('request body:', req.body);
  try {
    const {
      sellerId,
      campaignName,
      objective,
      dailyBudget,
      country,
      keywords,
      biddingStart,
      image,
      title,
      description,
      link,
      callToAction,
    } = req.body;

    // Basic validation
    if (!campaignName || !objective || !dailyBudget) {
      return res.status(400).json({ error: 'Required fields are missing' });
    }

    // Handle keywords if array
    const keywordString = Array.isArray(keywords) ? keywords.join(',') : keywords;

    const [result] = await db.query(
      `INSERT INTO campaigns 
        (sellerId,campaignName, objective, dailyBudget, country, keywords, biddingStart, image, title, description, link, callToAction)
       VALUES (? ,?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        sellerId,
        campaignName,
        objective,
        dailyBudget,
        country || '',
        keywordString || '',
        biddingStart || null,
        image || '',
        title || '',
        description || '',
        link || '',
        callToAction || '',
      ]
    );

    res.status(201).json({ message: 'Campaign created successfully', id: result.insertId });
  } catch (err) {
    console.error('Error creating campaign:', err);
    res.status(500).json({ error: 'Failed to create campaign' });
  }
};


// Get campaign by ID
// exports.getCampaignById = async (req, res) => {
//   try {
//     const [campaign] = await db.query('SELECT * FROM campaigns WHERE sellerId = ?', [
//       req.params.id,
//     ]);
//     res.json(campaign[0]);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch campaign' });
//   }
// };

exports.getCampaignsBySellerId = async (req, res) => {
  try {
    const [campaigns] = await db.query(
      'SELECT * FROM campaigns WHERE sellerId = ?',
      [req.params.sellerId]
    );
    res.json({ campaigns }); // Return as { campaigns: [...] }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
};
// Update campaign
exports.updateCampaign = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;

    await db.query('UPDATE campaigns SET ? WHERE id = ?', [data, id]);
    res.json({ message: 'Campaign updated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update campaign' });
  }
};

// Upload image
exports.uploadCampaignImage = (req, res) => {
  if (req.file) {
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ imageUrl });
  } else {
    res.status(400).json({ error: 'Image upload failed' });
  }
};

// exports.getProductByCatagory = async (req, res) => {

//     const { sellerId ,productCategory} = req.params;
// //   const {productCategory}= req.body.productCategory;
// console.log("Seller ID:", sellerId);
// console.log("Product Category:", productCategory);

//   try {
//     const [product] = await db.query(
//       `SELECT 
//         id, 
//         productName, 
//         productDescription, 
//         productPrice, 
//         productCategory, 
//         productImage, 
//         productRating, 
//         platformScreenShots,
//         topFeatures, 
//         requirements,
//         created_at, 
//         updated_at 
//        FROM products
//        WHERE sellerId = ? and productCategory  = ?
//        `,
//       [sellerId,productCategory]
//     );

//     if (product.length === 0) {
//       return res.status(404).json({ success: false, message: "Product not found" });
//     }

//     res.status(200).json({ success: true, product: product[0] });

//   } catch (err) {
//     console.error("Get Product By ID Error:", err);
//     res.status(500).json({ success: false, error: "Internal server error" });
//   }
// };

exports.getProductByCatagory = async (req, res) => {
  const { userId: sellerId } = req.params;
  const { productCategory } = req.query;

  try {
    const [products] = await db.query(
      `SELECT 
        id, productName, productDescription, productPrice, productCategory,
        productImage, productRating, platformScreenShots, topFeatures,
        requirements, created_at, updated_at 
      FROM products
      WHERE sellerId = ? AND productCategory = ?`,
      [sellerId, productCategory]
    );

    if (products.length === 0) {
      return res.status(404).json({ success: false, message: "No products found" });
    }

    res.status(200).json({ success: true, products });
  } catch (err) {
    console.error("Get Product By Category Error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};
