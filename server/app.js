// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const db = require('./db'); // Your MySQL promise pool
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const cookieParser = require('cookie-parser');
// const multer = require('multer');
// const path = require('path');

// const sellerRoutes = require('./routes/seller');
// const authRoutes = require('./routes/authRoutes');

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors({
//   origin: 'http://localhost:5173',
//   credentials: true
// }));
// app.use(express.json());
// app.use(cookieParser());

// app.use('/public', express.static(path.join(__dirname, 'public')));

// // Ensure /public directory exists
// const fs = require("fs");
// if (!fs.existsSync("public")) fs.mkdirSync("public");

// // Multer config
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, 'public/'),
//   filename: (req, file, cb) => cb(null, `${Date.now()}${path.extname(file.originalname)}`)
// });
// const upload = multer({ storage });

// // Signup Route
// app.post('/api/signup', upload.single('profilePhoto'), async (req, res) => {
//   const { name, email, phoneNumber, password, role } = req.body;
//   const profilePhoto = req.file ? req.file.filename : null;

//   const errors = [];
//   if (!name) errors.push('Name is required');
//   if (!email) errors.push('Email is required');
//   if (!phoneNumber) errors.push('Phone number is required');
//   if (!password) errors.push('Password is required');
//   if (!role) errors.push('Role is required');
//   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Invalid email');
//   if (password.length < 8) errors.push('Password must be at least 8 characters');

//   if (errors.length > 0) {
//     return res.status(400).json({ success: false, errors });
//   }

//   try {
//     const [existing] = await db.query('SELECT id FROM users WHERE email = ? OR phoneNumber = ?', [email, phoneNumber]);
//     if (existing.length > 0) {
//       return res.status(409).json({ success: false, error: 'Email or phone number already exists' });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const [result] = await db.query(
//       'INSERT INTO users (name, email, phoneNumber, password, role, profilePhoto) VALUES (?, ?, ?, ?, ?, ?)',
//       [name, email, phoneNumber, hashedPassword, role, profilePhoto]
//     );

//     const token = jwt.sign({ userId: result.insertId, email, role }, process.env.JWT_SECRET, { expiresIn: '1h' });

//     return res.status(201).json({
//       success: true,
//       message: 'Signup successful',
//       token,
//       user: {
//         id: result.insertId,
//         name,
//         email,
//         phoneNumber,
//         role,
//       profilePhoto: profilePhoto ? `http://localhost:${PORT}/public/${profilePhoto}` : null,

//       }
//     });

//   } catch (err) {
//     console.error("Signup Error:", err);
//     res.status(500).json({ success: false, error: 'Internal server error' });
//   }
// });

// // Routes
// app.use('/api/seller', sellerRoutes);
// app.use('/api', authRoutes);

// // Start Server
// app.listen(PORT, () => {
//   console.log(` Server running at http://localhost:${PORT}`);
// });

require('dotenv').config();
const http = require('http');
const express = require('express');
const cors = require('cors');
const db = require('./db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { Server } = require('socket.io');


const RouterPath = require("./routes/router.js");
const sellerRoutes = require('./routes/seller');
const buyerRoutes = require('./routes/buyer.js')
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoute.js');
const bankRoutes = require('./routes//bankRoutes.js')
const withdrawRoutes = require('./routes/withdrawRoutes.js')
const chatRoutes = require('./routes/chatRoutes');
const adminRoutes = require('./routes/adminRoutes.js');
const referalRoutes = require('./routes/referalRoutes.js');
const userRoute = require("./routes/userRoute.js")
const affiliateRoutes = require("./routes/affiliateRoutes.js")
const orderRoute = require("./routes/orderRoutes.js");
const helpdeskRoutes = require("./routes/helpdeskRoutes.js");
const submitProblemRoutes = require('./routes/sendProblemRoutes.js');
const downloadRoutes = require("./routes/downloadRoutes.js");
const chatBotController = require('./controller/chatBotController.js');
const adressRoutes = require('./routes/adressRoutes.js');
const domainRoutes = require('./routes/domainRoutes');
const affiliateDashboardRoutes = require('./routes/affiliateDashboardRoutes');
const blogRoutes = require('./routes/blogRoutes');
const affiliateUserRoutes = require('./routes/affiliateUserRoutes.js');
const campaignRoutes = require('./routes/campaignRoutes');
const walletRoutes = require('./routes/walletRoutes.js');
const keywordRoutes = require('./routes/keywordRoutes')
const router = require('./routes/affiliateCampaignRoutes.js');
const depositRouter = require("./routes/depositRouter");
const campaignDashboardRoutes = require("./routes/campaignDashboard.routes");




const app = express();
const PORT = process.env.PORT || 3000;


//socket io integration
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on("join_room", (data) => {
    socket.join(data.room); // ✅ correct usage
    console.log(`${data.userName} joined room: ${data.room}`);
  });

  socket.on("send_message", (data) => {
    console.log("Message received:", data);
    socket.to(data.room).emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});





// Ensure /public directory exists
if (!fs.existsSync('public')) {
  fs.mkdirSync('public');
}




// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}${path.extname(file.originalname)}`)
});

const upload = multer({ storage: storage });

// Signup route with file upload
app.post('/api/signup', upload.single('profilePhoto'), async (req, res) => {
  const { name, email, phoneNumber, password, role } = req.body;
  const profilePhoto = req.file ? req.file.filename : null;

  const errors = [];
  if (!name) errors.push('Name is required');
  if (!email) errors.push('Email is required');
  if (!phoneNumber) errors.push('Phone number is required');
  if (!password) errors.push('Password is required');
  if (!role) errors.push('Role is required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Invalid email');
  if (password.length < 8) errors.push('Password must be at least 8 characters');

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  try {
    const [existing] = await db.query(
      'SELECT id FROM users WHERE email = ? OR phoneNumber = ?',
      [email, phoneNumber]
    );
    if (existing.length > 0) {
      return res.status(409).json({ success: false, error: 'Email or phone number already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      'INSERT INTO users (name, email, phoneNumber, password, role, profilePhoto) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, phoneNumber, hashedPassword, role, profilePhoto]
    );

    const token = jwt.sign(
      { userId: result.insertId, email, role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res.status(201).json({
      success: true,
      message: 'Signup successful',
      token,
      user: {
        id: result.insertId,
        name,
        email,
        phoneNumber,
        role,
        profilePhoto: profilePhoto ? `/public/${profilePhoto}` : null
      }
    });
  } catch (err) {
    console.error('Signup Error:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Additional routes
app.use('/api/seller', sellerRoutes);
app.use('/api/buyer', buyerRoutes);
app.use('/api', authRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/product', productRoutes)
app.use('/api', bankRoutes);
app.use('/api', withdrawRoutes);
app.use('/api/chat', chatRoutes);
app.use("/api/admin", adminRoutes);
app.use('/api/referral', referalRoutes);
app.use('/api/refer', referalRoutes);
app.use("/api/wishlist", RouterPath);
app.use("/api/cart", RouterPath);
app.use("/api/users", userRoute)
app.use("/api/products", RouterPath),
  app.use('/', RouterPath);
app.use('/api/order', orderRoute);
app.use('/api/download', downloadRoutes);
app.use('/api', chatBotController);
app.use('/api/adress', adressRoutes);
app.use('/api/domains', domainRoutes);
app.use('/api/helpdesk', helpdeskRoutes);
app.use('/api/problems', submitProblemRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/affiliate/dashboard', affiliateDashboardRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/affiliate/user', affiliateUserRoutes);
app.use("/api/affiliate", affiliateRoutes);
app.use('/api', campaignRoutes);
app.use('/api/keywords', keywordRoutes);
app.use('/api/affiliate/wallet', walletRoutes);
app.use('/api/affiliate/campaign', router);
app.use("/api/affiliate/wallet/deposit", depositRouter);
app.use("/api/dashboardcampaign", campaignDashboardRoutes);






// app.listen(PORT, () => {
//   console.log(`✅ Server running at http://localhost:${PORT}`);
// });

server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});