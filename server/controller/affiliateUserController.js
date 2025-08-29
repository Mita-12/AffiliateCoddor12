// controller/affiliateUserController.js
const db = require('../db');

exports.getAllAffiliateUsers = async (req, res) => {
  try {
    // Get pagination parameters
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    // Get sorting parameters
    const sortBy = req.query.sortBy || 'created_at';
    const sortOrder = req.query.sortOrder === 'desc' ? 'DESC' : 'ASC';

    // Get filter parameters
    const { search, status, usageType } = req.query;

    // Build base query
    let query = `
      SELECT 
  u.id,
  u.userName AS name,
  u.email,
  u.referal_code AS earnCode,
  COUNT(r.id) AS referrals
FROM affiliate_users u
LEFT JOIN referal r ON r.user_id = u.id

      
    `;

    // Add WHERE clauses for filters
    const whereClauses = [];
    const params = [];

    if (search) {
      whereClauses.push(`(u.userName LIKE ? OR u.email LIKE ?)`);
      params.push(`%${search}%`, `%${search}%`);
    }

    if (status) {
      whereClauses.push(`u.status = ?`);
      params.push(status);
    }

    // if (usageType) {
    //   whereClauses.push(`u.usage_type = ?`);
    //   params.push(usageType);
    // }

    if (whereClauses.length > 0) {
      query += ` WHERE ${whereClauses.join(' AND ')}`;
    }

    // Add GROUP BY
    query += ` GROUP BY u.id`;

    // Add ORDER BY
    query += ` ORDER BY ${sortBy} ${sortOrder}`;

    // Add LIMIT and OFFSET
    query += ` LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    // Execute main query
    const [users] = await db.query(query, params);

    // Get total count for pagination
    let countQuery = `
      SELECT COUNT(DISTINCT u.id) AS total
      FROM affiliate_users u
    `;

    if (whereClauses.length > 0) {
      countQuery += ` WHERE ${whereClauses.join(' AND ')}`;
    }

    const [[{ total }]] = await db.query(countQuery, params.slice(0, -2)); // Remove limit/offset for count

    res.json({
      success: true,
      data: users,
      pagination: {
        total,
        page,
        
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });

  } catch (err) {
    console.error('Error fetching affiliate users:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch affiliate users',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

exports.getAffiliateUserDetails = async (req, res) => {
  try {
    const userId = req.params.id;
 if (isNaN(userId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid user ID format - must be numeric'
      });
    }
    // 1. First check if user exists in affiliate_users table
    const [user] = await db.query(
      `SELECT id, userName AS name, email, referal_code AS earnCode
       FROM affiliate_users 
       WHERE id = ?`,
      [userId]
    );

    if (!user || user.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Affiliate user not found',
        debugInfo: {
          queriedId: userId,
          tableChecked: 'affiliate_users'
        }
      });
    }

    // 2. Get referral stats (using affiliate_id which should match user.id)
    const [stats] = await db.query(
      `SELECT 
        COUNT(id) AS totalReferrals,
        COALESCE(SUM(commission), 0) AS totalEarnings,
        COALESCE(SUM(CASE WHEN status = 'paid' THEN commission ELSE 0 END), 0) AS paidEarnings,
        COALESCE(SUM(CASE WHEN status = 'pending' THEN commission ELSE 0 END), 0) AS pendingEarnings
       FROM affiliate_referrals 
       WHERE affiliate_id = ?`,
      [userId]
    );

    // 3. Get recent referrals
    const [referrals] = await db.query(
      `SELECT 
        r.id,
        u.id AS referredUserId,
        u.userName AS referredUserName,
        u.email AS referredUserEmail,
        r.commission,
        r.status AS referralStatus,
        r.created_at AS referralDate
       FROM affiliate_referrals r
       JOIN affiliate_users u ON r.referred_user_id = u.id
       WHERE r.affiliate_id = ?
       ORDER BY r.created_at DESC
       LIMIT 5`,
      [userId]
    );

    return res.json({
      success: true,
      data: {
        ...user[0],
        stats: stats[0], // COALESCE handles nulls
        recentReferrals: referrals
      }
    });

  } catch (err) {
    console.error('Database Error:', err);
    return res.status(500).json({
      success: false,
      error: 'Database operation failed',
      details: process.env.NODE_ENV === 'development' ? {
        message: err.message,
        sql: err.sql,
        parameters: [req.params.id]
      } : undefined
    });
  }
};
exports.getLoggedInAffiliateUsers = async (req, res) => {
  try {
    // 1. Verify authentication
    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required'
      });
    }

    const { id: affiliateId } = req.user;
    const { page = 1, limit = 10, search, status, sortBy = 'r.created_at', sortOrder = 'DESC' } = req.query;
    const offset = (page - 1) * limit;

    // 2. Build base query
    let query = `
      SELECT 
        r.id AS referral_id,
        u.id AS user_id,
        u.userName AS name,
        u.email,
        u.status,
        r.created_at,
        r.commission,
        r.status AS referral_status
      FROM affiliate_referrals r
      INNER JOIN affiliate_users u ON r.referred_user_id = u.id
      WHERE r.affiliate_id = ?
    `;

    const params = [affiliateId];
    const whereClauses = [];

    if (search) {
      whereClauses.push(`(u.userName LIKE ? OR u.email LIKE ?)`);
      params.push(`%${search}%`, `%${search}%`);
    }

    if (status) {
      whereClauses.push(`u.status = ?`);
      params.push(status);
    }

    if (whereClauses.length > 0) {
      query += ` AND ${whereClauses.join(' AND ')}`;
    }

    // 3. Get paginated results
    const [referrals] = await db.query(
      `${query} 
       ORDER BY ${sortBy} ${sortOrder}
       LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    // 4. Get total count
    const [[{ total }]] = await db.query(
      `SELECT COUNT(*) AS total
       FROM affiliate_referrals r
       INNER JOIN affiliate_users u ON r.referred_user_id = u.id
       WHERE r.affiliate_id = ?${whereClauses.length > 0 ? ` AND ${whereClauses.join(' AND ')}` : ''}`,
      params
    );

    return res.json({
      success: true,
      data: referrals,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit)
      }
    });

  } catch (err) {
    console.error('Error in getLoggedInAffiliateUsers:', err);
    return res.status(500).json({
      success: false,
      error: 'Server error while fetching referrals',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};