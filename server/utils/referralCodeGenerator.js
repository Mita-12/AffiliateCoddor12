// utils/referralCodeGenerator.js
const generateReferralCode = (userId, userName) => {
  // Get first 3 letters of username (or default to 'usr')
  const namePart = userName ? userName.slice(0, 3).toLowerCase() : 'usr';
  
  // Generate random 4-digit number
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  
  // Combine with user ID for uniqueness
  return `${namePart}${randomPart}${userId}`.toUpperCase();
};

module.exports = generateReferralCode;