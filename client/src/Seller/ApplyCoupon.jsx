import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ApplyCoupon = ({ id }) => {
  const [couponCode, setCouponCode] = useState("");
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [approvedCoupons, setApprovedCoupons] = useState([]);
  const [rejectedCoupons, setRejectedCoupons] = useState([]);

  const handleApplyCoupon = async () => {
    try {
      const res = await axios.post('http://localhost:3000/api/seller/coupon-request', {
        id,
        couponCode,
      });

      if (res.status === 200) {
        setMessage("Coupon request sent to admin for approval.");
        setCouponCode(""); // Reset field
        setError(null);
        // Refresh the coupon lists
        fetchApprovedCoupons();
        fetchRejectedCoupons();
      }
    } catch (err) {
      console.error("Error applying coupon:", err);
      setError(err.response?.data?.message || "Something went wrong");
      setMessage(null);
    }
  };

  const fetchApprovedCoupons = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/seller/approved-coupons/${id}`);
      setApprovedCoupons(res.data);
    } catch (err) {
      console.error("Error fetching approved coupons:", err);
    }
  };

  const fetchRejectedCoupons = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/seller/rejected-coupons/${id}`);
      setRejectedCoupons(res.data);
    } catch (err) {
      console.error("Error fetching rejected coupons:", err);
    }
  };

  useEffect(() => {
    fetchApprovedCoupons();
    fetchRejectedCoupons();
  }, []);

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Coupon Management</h2>

      {/* Coupon Application Form */}
      <div className="mb-8">
        <div className="mb-4">
          <label htmlFor="couponCode" className="block text-sm font-medium text-gray-700 mb-1">
            Apply New Coupon
          </label>
          <input
            id="couponCode"
            type="text"
            placeholder="Enter coupon code"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        {message && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-sm">
            {message}
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleApplyCoupon}
          disabled={!couponCode.trim()}
          className={`w-full py-2 px-4 rounded-lg font-medium transition ${couponCode.trim() ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
        >
          Submit for Approval
        </button>
      </div>

      {/* Approved Coupons Section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-3 pb-2 border-b border-gray-200">
          Approved Coupons
          <span className="ml-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
            {approvedCoupons.length}
          </span>
        </h3>
        {approvedCoupons.length > 0 ? (
          <ul className="space-y-2">
            {approvedCoupons.map((coupon) => (
              <li
                key={coupon.id}
                className="flex items-center justify-between px-4 py-3 rounded-lg bg-green-50 border border-green-100"
              >
                <span className="font-medium text-green-800">{coupon.coupon_code}</span>
                <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full">
                  Approved
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-4 bg-gray-50 rounded-lg">
            <p className="text-gray-500">No approved coupons yet</p>
          </div>
        )}
      </div>

      {/* Rejected Coupons Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3 pb-2 border-b border-gray-200">
          Rejected Coupons
          <span className="ml-2 bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
            {rejectedCoupons.length}
          </span>
        </h3>
        {rejectedCoupons.length > 0 ? (
          <ul className="space-y-2">
            {rejectedCoupons.map((coupon) => (
              <li
                key={coupon.id}
                className="flex items-center justify-between px-4 py-3 rounded-lg bg-red-50 border border-red-100"
              >
                <span className="font-medium text-red-800">{coupon.coupon_code}</span>
                <span className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded-full">
                  Rejected
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-4 bg-gray-50 rounded-lg">
            <p className="text-gray-500">No rejected coupons</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplyCoupon;