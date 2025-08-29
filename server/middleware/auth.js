// const jwt = require('jsonwebtoken');
// const cookieParser = require('cookie-parser')

// const authenticate = (req, res, next) => {
//   const authHeader = req.headers.authorization;

//   // Check if Authorization header exists
//   if (!authHeader || !authHeader.startsWith('Bearer ')) {
//     return res.status(401).json({ error: 'Authorization header missing or invalid' });
//   }

//   const token = authHeader.split(' ')[1];

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Attach user data to requestz
//     // req.user = decoded; 
//     // console.log(user);
//     // e.g., { userId, email, role }
//     next();
//   } catch (err) {
//     console.error('JWT verification failed:', err.message);
//     return res.status(403).json({ error: 'Invalid or expired token' });
//   }
// };

// module.exports = authenticate;



const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser')

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check if Authorization header exists
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authorization header missing or invalid' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
     // console.log(decoded);

    // Attach user data to request
    req.user = decoded; // e.g., { userId, email, role }
     
    req.user = {
      userId: decoded.id,
      id: decoded.id
    };
    //  console.log(req.user);
    
    next();
  } catch (err) {
    console.error('JWT verification failed:', err.message);
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

module.exports = authenticate;