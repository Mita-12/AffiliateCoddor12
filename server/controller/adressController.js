const pool = require('../db');

// @desc    Create a new address
// @route   POST /api/addresses
// @access  Private
const createAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        
          const {
  street,
  village_town,
  block,
  district,
  state,
  country,
  postal_pin,
  isDefault
} = req.body;
console.log(req.body);

        // Validate required fields
       if (!village_town || !district || !state || !country || !postal_pin) {
  return res.status(400).json({
    success: false,
    message: 'Please provide all required address fields'
  });
}

        // If setting as default, unset any existing default address
        if (isDefault) {
            await pool.query(
                'UPDATE addresses SET is_default = FALSE WHERE user_id = ?',
                [userId]
            );
        }

        // Insert new address
        const [result] = await pool.query(
            `INSERT INTO addresses 
            (user_id, street, village_town, block, district, state, country, postal_pin, is_default)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [userId, street, village_town, block, district, state, country, postal_pin, isDefault || false]

        );

        const [newAddress] = await pool.query(
            'SELECT * FROM addresses WHERE address_id  = ?',
            [result.insertId]
        );

        res.status(201).json({
            success: true,
            message: 'Address saved successfully',
            data: newAddress[0]
        });
    } catch (error) {
        console.error('Error saving address:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to save address',
            error: error.message
        });
    }
};

// @desc    Get all addresses for a user
// @route   GET /api/addresses                                 
// @access  Private
const getUserAddresses = async (req, res) => {
    try {
        const userId = req.user.id
        const [addresses] = await pool.query(
            'SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, created_at DESC',
            [userId]
        );

        res.status(200).json({
            success: true,
            count: addresses.length,
            data: addresses
        });
    } catch (error) {
        console.error('Error fetching addresses:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch addresses',
            error: error.message
        });
    }
};

// @desc    Update an address
// @route   PUT /api/addresses/:id
// @access  Private
const updateAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const addressId = req.params.id;
        const { street, villageTown, block, district, state, country, postalPin, isDefault } = req.body;

        // Check if address exists and belongs to user
        const [address] = await pool.query(
            'SELECT * FROM addresses WHERE id = ? AND user_id = ?',
            [addressId, userId]
        );

        if (address.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Address not found'
            });
        }

        // If setting as default, unset any existing default address
        if (isDefault) {
            await pool.query(
                'UPDATE addresses SET is_default = FALSE WHERE user_id = ? AND id != ?',
                [userId, addressId]
            );
        }

        // Update address
        await pool.query(
            `UPDATE addresses SET
            street = ?,
            village_town = ?,
            block = ?,
            district = ?,
            state = ?,
            country = ?,
            postal_pin = ?,
            is_default = ?,
            updated_at = CURRENT_TIMESTAMP
            WHERE id = ? AND user_id = ?`,
            [
                street || address[0].street,
                villageTown || address[0].village_town,
                block || address[0].block,
                district || address[0].district,
                state || address[0].state,
                country || address[0].country,
                postalPin || address[0].postal_pin,
                isDefault !== undefined ? isDefault : address[0].is_default,
                addressId,
                userId
            ]
        );

        // Get updated address
        const [updatedAddress] = await pool.query(
            'SELECT * FROM addresses WHERE id = ?',
            [addressId]
        );

        res.status(200).json({
            success: true,
            message: 'Address updated successfully',
            data: updatedAddress[0]
        });
    } catch (error) {
        console.error('Error updating address:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update address',
            error: error.message
        });
    }
};

// @desc    Delete an address
// @route   DELETE /api/addresses/:id
// @access  Private
const deleteAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const addressId = req.params.id;

        // Check if address exists and belongs to user
        const [address] = await pool.query(
            'SELECT * FROM addresses WHERE id = ? AND user_id = ?',
            [addressId, userId]
        );

        if (address.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Address not found'
            });
        }

        // Delete address
        await pool.query(
            'DELETE FROM addresses WHERE id = ? AND user_id = ?',
            [addressId, userId]
        );

        res.status(200).json({
            success: true,
            message: 'Address deleted successfully',
            data: address[0]
        });
    } catch (error) {
        console.error('Error deleting address:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete address',
            error: error.message
        });
    }
};

module.exports = {
    createAddress,
    getUserAddresses,
    updateAddress,
    deleteAddress
};