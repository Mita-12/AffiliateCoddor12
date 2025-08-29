const express = require("express");
const router = express.Router();
const { login,adminLogin, updateProfile } = require("../controller/authcontroller.js");
const auth = require('../middleware/auth.js')
const multer = require("multer")

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/"),
  filename: (req, file, cb) => cb(null, Date.now() + "_" + file.originalname),
});
const upload = multer({ storage });

router.post("/login", login);
// router.put("/updateProfile/:id",updateProfile)
router.put("/updateProfile/:id", auth, upload.single("profilePhoto"), updateProfile);
// router.post('/admin-login', adminLogin);
module.exports = router;
