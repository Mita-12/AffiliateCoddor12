// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');
// const { uploadProduct , getProducts, deleteProduct, getUploadHistory, getProductById, getProductCount } = require('../controller/productController');

// const auth = require('../middleware/auth');                                  

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     const uploadPath = path.join(__dirname, '../uploads/');
//     if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
//     cb(null, uploadPath);
//   },
//   filename: function (req, file, cb) {
//   const uniqueName = Date.now() + path.extname(file.originalname);

//     cb(null, uniqueName);
//   }
// });
// const upload = multer({ storage });


// // router.post("/upload",auth, upload.single('productImage'), uploadProduct);
// router.post(
//   "/upload",
//   auth,
//   upload.fields([
//     { name: 'productImage', maxCount: 1 },
//     { name: 'platformScreenShots', maxCount: 5 } 
//   ]),
//   uploadProduct
// );
// // router.get("/getAll",auth, getProducts);
// router.get("/getAll", getProducts);
// router.get('/getproduct/:id', auth,  getProductById);
// router.delete("/deleteProduct/:id",auth,deleteProduct)
// router.get("/history",auth,getUploadHistory )
// router.get("/product-count",getProductCount)
// module.exports = router;

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const {
  uploadProduct,
  getProducts,
  deleteProduct,
  getUploadHistory,
  getProductById,
  getProductCount,
  getProductsByCategory,
  getSellerProduct
} = require('../controller/productController');

const auth = require('../middleware/auth');

// ✅ Storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, '../uploads/');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

// ✅ File filter (optional for stricter type checking)
const fileFilter = (req, file, cb) => {
  const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const allowedZipTypes = ['application/zip', 'application/x-zip-compressed'];

  if (file.fieldname === 'productImage' || file.fieldname === 'platformScreenShots') {
    if (allowedImageTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, or WEBP images allowed'));
    }
  } else if (file.fieldname === 'projectZipFile') {
    if (allowedZipTypes.includes(file.mimetype) || file.originalname.endsWith('.zip')) {
      cb(null, true);
    } else {
      cb(new Error('Only ZIP files allowed'));
    }
  } else {
    cb(null, true);
  }
};

// ✅ Multer setup
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 150 * 1024 * 1024 // max 50MB
  }
});

// ✅ Routes
router.post(
  '/upload',
  auth,
  upload.fields([
    { name: 'productImage', maxCount: 1 },
    { name: 'platformScreenShots', maxCount: 5 },
    { name: 'projectZipFile', maxCount: 1 } // ✅ include ZIP file here
  ]),
  uploadProduct
);

router.get('/getAll', getProducts);
router.get('/getsellerproduct/:id', getSellerProduct);
router.get('/getproduct/:id',  getProductById);
router.delete('/deleteProduct/:id', auth, deleteProduct);
router.get('/history', auth, getUploadHistory);
router.get('/product-count', getProductCount);
router.get('/getProductsByCategory/:category', getProductsByCategory);

module.exports = router;






