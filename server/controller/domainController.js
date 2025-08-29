const db = require('../db');

exports.getAllDomains = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM domain_auctions where status = "active" ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSingleDomain = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM domain_auctions WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Domain not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// exports.placeBid = async (req, res) => {
//   const { bidAmount } = req.body;
//   const domainId = req.params.id;

//   try {
//     const [domain] = await db.query('SELECT * FROM domain_auctions WHERE id = ?', [domainId]);
//     if (!domain.length) return res.status(404).json({ message: 'Domain not found' });

//     const currentBid = parseFloat(domain[0].current_bid);
//     if (bidAmount <= currentBid) {
//       return res.status(400).json({ message: 'Bid must be higher than current bid' });
//     }

//     await db.query(
//       'UPDATE domain_auctions SET current_bid = ?, bids = bids + 1 WHERE id = ?',
//       [bidAmount, domainId]
//     );

//     res.json({ message: 'Bid placed successfully' });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


// seller cant bid their own domain
// exports.placeBid = async (req, res) => {
//   const { bidAmount, userId } = req.body;
//   const domainId = req.params.id;

//   try {
//     // 1. Fetch domain by ID
//     const [domain] = await db.query('SELECT * FROM domain_auctions WHERE id = ?', [domainId]);
//     if (!domain.length) return res.status(404).json({ message: 'Domain not found' });

//     const domainData = domain[0];

//     // 2. Prevent seller from bidding
//     if (domainData.sellerId === userId) {
//       return res.status(403).json({ message: 'You cannot bid on your own domain' });
//     }

//     // 3. Validate bid amount
//     const currentBid = parseFloat(domainData.current_bid);
//     if (bidAmount <= currentBid) {
//       return res.status(400).json({ message: 'Bid must be higher than current bid' });
//     }

//     // 4. Update bid
//     await db.query(
//       'UPDATE domain_auctions SET current_bid = ?, bids = bids + 1 WHERE id = ?',
//       [bidAmount, domainId]
//     );

//     res.json({ message: 'Bid placed successfully' });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


exports.placeBid = async (req, res) => {
  const { bidAmount, userId } = req.body;
  const domainId = req.params.id;

  try {
    // 1. Check if the user is a seller
    const [userRows] = await db.query("SELECT role FROM users WHERE id = ?", [userId]);
    if (!userRows.length) return res.status(404).json({ message: "User not found" });

    const userRole = userRows[0].role;
    console.log(`User role: ${userRole}`);
    
    if (userRole === "seller") {
      return res.status(403).json({ message: "Sellers are not allowed to bid" });
    }

    // 2. Fetch domain
    const [domain] = await db.query('SELECT * FROM domain_auctions WHERE id = ?', [domainId]);
    if (!domain.length) return res.status(404).json({ message: 'Domain not found' });

    // 3. Validate bid
    const currentBid = parseFloat(domain[0].current_bid);
    if (bidAmount <= currentBid) {
      return res.status(400).json({ message: 'Bid must be higher than current bid' });
    }
    // 4. Insert bid into domain_bids table
    await db.query(
      'INSERT INTO domain_bids (domain_id, bidder_id, bid_amount) VALUES (?, ?, ?)',
      [domainId, userId, bidAmount]
    );
    // 4. Update bid
    await db.query(
      'UPDATE domain_auctions SET current_bid = ?, bids = bids + 1 WHERE id = ?',
      [bidAmount, domainId]
    );

    res.json({ message: 'Bid placed successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createDomainAuction = async (req, res) => {
  const { domain_name, reserve_range, traffic, time_left } = req.body;

  if (!domain_name || !time_left) {
    return res.status(400).json({ message: "Domain name and time left are required" });
  }

  try {
    const [result] = await db.query(
      `INSERT INTO domain_auctions (domain_name, reserve_range, traffic, time_left, bids, current_bid) 
       VALUES (?, ?, ?, ?, 0, 0)`,
      [domain_name, reserve_range, traffic, time_left]
    );


    res.status(201).json({ success: true, id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating auction', error: err.message });
  }
};


exports.getBiddingHistory = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        db.id AS bid_id,
        db.domain_id,
        d.domain_name,
        u.name AS bidder_name,
        db.bid_amount,
        db.bid_time
      FROM domain_bids db
      JOIN users u ON db.bidder_id = u.id
      JOIN domain_auctions d ON db.domain_id = d.id
      ORDER BY db.bid_time DESC
    `);

    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch bidding history." });
  }
};

// controller
exports.getAllDomainWithBids = async (req, res) => {
  try {
    const [domains] = await db.query(`
      SELECT d.id, d.domain_name, d.reserve_range, d.traffic, d.time_left, d.bids, d.current_bid,
             u.name AS seller_name
      FROM domain_auctions d
      LEFT JOIN users u ON d.sellerId = u.id
      ORDER BY d.created_at DESC
    `);

    res.json(domains);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch domain data", error: err.message });
  }
};

exports.getSellerBiddingHistory = async (req, res) => {
  
  
  const {sellerId} = req.params;
console.log(`Seller ID: ${sellerId}`);

  if (!sellerId) {
    return res.status(400).json({ error: "Seller ID is required" });
  }

  try {
    const [rows] = await db.query(`
      SELECT 
        db.id AS bid_id,
        db.domain_id,
        d.domain_name,
        u.name AS bidder_name,
        db.bid_amount,
        db.bid_time
      FROM domain_bids db
      JOIN users u ON db.bidder_id = u.id
      JOIN domain_auctions d ON db.domain_id = d.id
      WHERE d.sellerId = ?
      ORDER BY db.bid_time DESC
    `, [sellerId]);

    res.json(rows);
  } catch (error) {
    console.error("DB Error:", error); 
    res.status(500).json({ error: "Failed to fetch bidding history." });
  }
};

// domainController.js
exports.confirmBid = async (req, res) => {
  const { bidId } = req.params;  // <- Fix this line
  console.log(`Confirming bid with ID: ${bidId}`);

  try {
    const [result] = await db.query(
      "UPDATE domain_bids SET status = 'confirmed' WHERE id = ?",
      [bidId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Bid not found" });
    }

    res.json({ success: true, message: "Bid confirmed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error confirming bid" });
  }
};

exports.deleteDomain = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query("DELETE FROM domain_auctions WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Domain not found" });
    }

    res.status(200).json({ message: "Domain deleted successfully" });
  } catch (error) {
    console.error("Error deleting domain:", error);
    res.status(500).json({ message: "Failed to delete domain" });
  }
};

// Pause or resume a domain
exports.toggleDomainStatus = async (req, res) => {
  const { id } = req.params;
  try {
    // Get current status
    const [rows] = await db.query("SELECT status FROM domain_auctions WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Domain not found" });
    }

    const currentStatus = rows[0].status;
    const newStatus = currentStatus === "paused" ? "active" : "paused";

    await db.query("UPDATE domain_auctions SET status = ? WHERE id = ?", [newStatus, id]);

    res.status(200).json({ message: `Domain is now ${newStatus}`, status: newStatus });
  } catch (error) {
    console.error("Error toggling status:", error);
    res.status(500).json({ message: "Failed to update status" });
  }
};


// exports.confirmBid = async (req, res) => {
//   console.log(req.params);
  
//    const { id } = req.params;  
//   console.log(`Confirming bid with ID: ${id}`);
//   try {
//     const [result] = await db.query("UPDATE domain_bids SET status = 'confirmed' WHERE id = ?", [id]);
//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Bid not found" });
//     }
//     res.json({ success: true, message: "Bid confirmed" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: "Error confirming bid" });
//   }
// };