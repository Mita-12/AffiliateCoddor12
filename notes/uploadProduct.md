// import React, { useState } from "react";
// import axios from "axios";
// import { toast } from "sonner";
// import { useNavigate } from "react-router-dom";
// import swal from 'sweetalert'

// const API_URL = "http://localhost:3000/api/product/upload";
// const MAX_SCREENSHOTS = 5;
// const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
// const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/webp"];

// const UploadProduct = () => {
//   const [formData, setFormData] = useState({
//     productName: "",
//     productTitle: "",
//     productDescription: "",
//     productPrice: "",
//     productCategory: "",
//     productImage: null,
//     platformScreenShots: [],
//     topFeatures: "",
//     requirements: ""
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [imagePreview, setImagePreview] = useState(null);
//   const [screenshotsPreviews, setScreenshotsPreviews] = useState([]);
//   const navigate = useNavigate()

//   const validateForm = () => {
//     const newErrors = {};
    
//     if (!formData.productName.trim()) newErrors.productName = "Product name is required";
//     if (!formData.productDescription.trim()) newErrors.productDescription = "Description is required";
//     if (!formData.productPrice) newErrors.productPrice = "Price is required";
//     if (parseFloat(formData.productPrice) <= 0) newErrors.productPrice = "Price must be positive";
//     if (!formData.productCategory.trim()) newErrors.productCategory = "Category is required";
    
//     if (!formData.productImage) {
//       newErrors.productImage = "Main image is required";
//     } else if (formData.productImage.size > MAX_FILE_SIZE) {
//       newErrors.productImage = "Image too large (max 5MB)";
//     } else if (!ALLOWED_FILE_TYPES.includes(formData.productImage.type)) {
//       newErrors.productImage = "Only JPG, PNG, or WEBP images are allowed";
//     }
    
//     if (formData.platformScreenShots.length > MAX_SCREENSHOTS) {
//       newErrors.platformScreenShots = `Maximum ${MAX_SCREENSHOTS} screenshots allowed`;
//     }
    
//     formData.platformScreenShots.forEach((file, index) => {
//       if (file.size > MAX_FILE_SIZE) {
//         newErrors.platformScreenShots = `Screenshot ${index + 1} is too large (max 5MB)`;
//       } else if (!ALLOWED_FILE_TYPES.includes(file.type)) {
//         newErrors.platformScreenShots = `Screenshot ${index + 1} must be JPG, PNG, or WEBP`;
//       }
//     });
    
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
    
//     if (name === "productImage" && files && files[0]) {
//       const file = files[0];
//       setFormData({ ...formData, productImage: file });
      
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImagePreview(reader.result);
//       };
//       reader.readAsDataURL(file);
//     } else if (name === "platformScreenShots" && files && files.length > 0) {
//       const existingScreenshots = formData.platformScreenShots;
//       const newScreenshots = Array.from(files);
      
//       if (existingScreenshots.length + newScreenshots.length > MAX_SCREENSHOTS) {
//         setErrors({
//           ...errors,
//           platformScreenShots: `You can only upload ${MAX_SCREENSHOTS} screenshots maximum`
//         });
//         return;
//       }
      
//       const allScreenshots = [...existingScreenshots, ...newScreenshots];
//       setFormData({ ...formData, platformScreenShots: allScreenshots });
      
//       const previewPromises = allScreenshots.map(file => {
//         return new Promise((resolve) => {
//           const reader = new FileReader();
//           reader.onloadend = () => resolve(reader.result);
//           reader.readAsDataURL(file);
//         });
//       });
      
//       Promise.all(previewPromises).then(previews => {
//         setScreenshotsPreviews(previews);
//       });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
    
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: "" }));
//     }
//   };

//   const removeScreenshot = (index) => {
//     const updatedScreenshots = [...formData.platformScreenShots];
//     updatedScreenshots.splice(index, 1);
//     setFormData({...formData, platformScreenShots: updatedScreenshots});
    
//     const updatedPreviews = [...screenshotsPreviews];
//     updatedPreviews.splice(index, 1);
//     setScreenshotsPreviews(updatedPreviews);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;
    
//     const token = localStorage.getItem("token");
//     if (!token) {
//       toast.error("Authentication required. Please log in.");
//       return;
//     }

//     setLoading(true);
//     setUploadProgress(0);

//     try {
//       const data = new FormData();
      
//       Object.entries(formData).forEach(([key, value]) => {
//         if (key === "platformScreenShots") {
//           value.forEach(file => data.append(key, file));
//         } else if (value !== null && value !== "") {
//           data.append(key, value);
//         }
//       });

//       const response = await axios.post(API_URL, data, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//           Authorization: `Bearer ${token}`,
//         },
//         onUploadProgress: (progressEvent) => {
//           const percentCompleted = Math.round(
//             (progressEvent.loaded * 100) / progressEvent.total
//           );
//           setUploadProgress(percentCompleted);
//         },
//       });
//         swal("Hello world!");
//       toast.success(response.data.message);
      
//       // Reset form
//       setFormData({
//         productName: "",
//         productTitle: "",
//         productDescription: "",
//         productPrice: "",
//         productCategory: "",
//         productImage: null,
//         platformScreenShots: [],
//         topFeatures: "",
//         requirements: ""
//       });
//       setImagePreview(null);
//       setScreenshotsPreviews([]);
//     } catch (err) {
//       console.error("Upload error:", err);
//       toast.error(err.response?.data?.message || "Upload failed. Please try again.");
//     } finally {
//       setLoading(false);
//       setUploadProgress(0);
//       navigate("/")
//     }
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md mt-10 mb-10">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">Upload New Product</h2>
//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* Product Name */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
//           <input
//             type="text"
//             name="productName"
//             value={formData.productName}
//             onChange={handleChange}
//             placeholder="Enter product name"
//             className={`w-full px-3 py-2 border rounded-md ${errors.productName ? "border-red-500" : "border-gray-300"}`}
//           />
//           {errors.productName && <p className="mt-1 text-sm text-red-600">{errors.productName}</p>}
//         </div>

//         {/* Product Title */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Product Title</label>
//           <input
//             type="text"
//             name="productTitle"
//             value={formData.productTitle}
//             onChange={handleChange}
//             placeholder="Enter short title"
//             className="w-full px-3 py-2 border border-gray-300 rounded-md"
//           />
//         </div>

//         {/* Product Description */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
//           <textarea
//             name="productDescription"
//             value={formData.productDescription}
//             onChange={handleChange}
//             placeholder="Detailed product description"
//             rows={4}
//             className={`w-full px-3 py-2 border rounded-md ${errors.productDescription ? "border-red-500" : "border-gray-300"}`}
//           />
//           {errors.productDescription && <p className="mt-1 text-sm text-red-600">{errors.productDescription}</p>}
//         </div>

//         {/* Price and Category */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Price ($) *</label>
//             <input
//               type="number"
//               name="productPrice"
//               value={formData.productPrice}
//               onChange={handleChange}
//               placeholder="0.00"
//               min="0"
//               step="0.01"
//               className={`w-full px-3 py-2 border rounded-md ${errors.productPrice ? "border-red-500" : "border-gray-300"}`}
//             />
//             {errors.productPrice && <p className="mt-1 text-sm text-red-600">{errors.productPrice}</p>}
//           </div>
//           {/* <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
//             <input
//               type="text"
//               name="productCategory"
//               value={formData.productCategory}
//               onChange={handleChange}
//               placeholder="e.g., Software, Game"
//               className={`w-full px-3 py-2 border rounded-md ${errors.productCategory ? "border-red-500" : "border-gray-300"}`}
//             />
//             {errors.productCategory && <p className="mt-1 text-sm text-red-600">{errors.productCategory}</p>}
//           </div> */}
//           <div>
//   <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
//   <select
//     name="productCategory"
//     value={formData.productCategory}
//     onChange={handleChange}
//     className={`w-full px-3 py-2 border rounded-md ${errors.productCategory ? "border-red-500" : "border-gray-300"}`}
//   >
//     <option value="">Select a category</option>
//     <option value="Templates">Templates</option>
//     <option value="Code">Code </option>
//     <option value="Mobile App">Mobile App </option>
//     <option value="UI/UX">UI/UX </option>
//     <option value="Tools">Tools</option>
//   </select>
//   {errors.productCategory && <p className="mt-1 text-sm text-red-600">{errors.productCategory}</p>}
// </div>
//         </div>

//         {/* Top Features */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Top Features</label>
//           <textarea
//             name="topFeatures"
//             value={formData.topFeatures}
//             onChange={handleChange}
//             placeholder="Enter key features separated by commas"
//             rows={2}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md"
//           />
//         </div>

//         {/* Requirements */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">System Requirements</label>
//           <textarea
//             name="requirements"
//             value={formData.requirements}
//             onChange={handleChange}
//             placeholder="Minimum system requirements"
//             rows={3}
//             className="w-full px-3 py-2 border border-gray-300 rounded-md"
//           />
//         </div>

//         {/* Main Product Image */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Main Product Image *</label>
//           <input
//             type="file"
//             name="productImage"
//             onChange={handleChange}
//             accept="image/*"
//             className="block w-full text-sm text-gray-500
//               file:mr-4 file:py-2 file:px-4
//               file:rounded-md file:border-0
//               file:text-sm file:font-semibold
//               file:bg-blue-50 file:text-blue-700
//               hover:file:bg-blue-100"
//           />
//           {errors.productImage && <p className="mt-1 text-sm text-red-600">{errors.productImage}</p>}
          
//           {imagePreview && (
//             <div className="mt-3">
//               <p className="text-sm text-gray-500 mb-1">Image Preview:</p>
//               <img 
//                 src={imagePreview} 
//                 alt="Product preview" 
//                 className="h-32 object-contain border rounded-md"
//               />
//             </div>
//           )}
//         </div>

//         {/* Platform Screenshots */}
//         <div className="space-y-2">
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Platform Screenshots (Max {MAX_SCREENSHOTS})
//             <span className="text-xs text-gray-500 ml-1">(JPEG, PNG, WEBP up to 5MB each)</span>
//           </label>
          
//           <div className="flex items-center gap-3">
//             <label className="cursor-pointer">
//               <span className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
//                 <svg className="-ml-1 mr-2 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
//                 </svg>
//                 Add Images
//               </span>
//               <input
//                 type="file"
//                 name="platformScreenShots"
//                 multiple
//                 onChange={handleChange}
//                 accept="image/jpeg, image/png, image/webp"
//                 className="hidden"
//                 key={formData.platformScreenShots.length}
//               />
//             </label>
            
//             {formData.platformScreenShots.length > 0 && (
//               <span className="text-sm text-gray-500">
//                 {formData.platformScreenShots.length} {formData.platformScreenShots.length === 1 ? 'image' : 'images'} selected
//                 <button 
//                   type="button"
//                   onClick={() => {
//                     setFormData({...formData, platformScreenShots: []});
//                     setScreenshotsPreviews([]);
//                   }}
//                   className="ml-2 text-red-500 hover:text-red-700 text-xs"
//                 >
//                   Clear all
//                 </button>
//               </span>
//             )}
//           </div>

//           {errors.platformScreenShots && (
//             <p className="mt-1 text-sm text-red-600">{errors.platformScreenShots}</p>
//           )}
          
//           {screenshotsPreviews.length > 0 && (
//             <div className="mt-3 space-y-3">
//               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//                 {screenshotsPreviews.map((preview, index) => (
//                   <div key={index} className="relative group">
//                     <div className="aspect-square overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
//                       <img 
//                         src={preview} 
//                         alt={`Screenshot preview ${index + 1}`} 
//                         className="w-full h-full object-cover"
//                       />
//                     </div>
                    
//                     <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
//                       <button
//                         type="button"
//                         onClick={() => removeScreenshot(index)}
//                         className="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
//                         title="Remove image"
//                       >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                         </svg>
//                       </button>
//                     </div>
                    
//                     <div className="mt-1 text-xs text-gray-500 truncate">
//                       {formData.platformScreenShots[index].name}
//                       <div className="text-xs text-gray-400">
//                         {(formData.platformScreenShots[index].size / 1024 / 1024).toFixed(2)} MB
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Upload Progress */}
//         {uploadProgress > 0 && uploadProgress < 100 && (
//           <div className="pt-2">
//             <div className="flex justify-between text-sm text-gray-600 mb-1">
//               <span>Uploading: {uploadProgress}%</span>
//               <span>{uploadProgress === 100 ? "Processing..." : ""}</span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-2.5">
//               <div 
//                 className="bg-blue-600 h-2.5 rounded-full" 
//                 style={{ width: `${uploadProgress}%` }}
//               ></div>
//             </div>
//           </div>
//         )}

//         {/* Submit Button */}
//         <button
//           type="submit"
//           disabled={loading}
//           className={`w-full py-3 px-4 rounded-md text-white font-medium ${
//             loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
//           } transition-colors`}
//         >
//           {loading ? (
//             <span className="flex items-center justify-center">
//               <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//               </svg>
//               Uploading...
//             </span>
//           ) : (
//             "Upload Product"
//           )}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default UploadProduct;


import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import swal from "sweetalert";

const API_URL = "http://localhost:3000/api/product/upload";
const MAX_SCREENSHOTS = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_ZIP_SIZE = 50 * 1024 * 1024; // 50MB
const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ALLOWED_ZIP_TYPES = ["application/zip", "application/x-zip-compressed"];

const UploadProduct = () => {
  const [formData, setFormData] = useState({
    productName: "",
    productTitle: "",
    productDescription: "",
    productPrice: "",
    productCategory: "",
    productImage: null,
    platformScreenShots: [],
    topFeatures: "",
    requirements: "",
    projectZipFile: null,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [imagePreview, setImagePreview] = useState(null);
  const [screenshotsPreviews, setScreenshotsPreviews] = useState([]);
  const [zipFileInfo, setZipFileInfo] = useState(null);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!formData.productName.trim()) newErrors.productName = "Product name is required";
    if (!formData.productDescription.trim()) newErrors.productDescription = "Description is required";
    if (!formData.productPrice) newErrors.productPrice = "Price is required";
    if (parseFloat(formData.productPrice) <= 0) newErrors.productPrice = "Price must be positive";
    if (!formData.productCategory.trim()) newErrors.productCategory = "Category is required";

    if (!formData.productImage) {
      newErrors.productImage = "Main image is required";
    } else if (formData.productImage.size > MAX_FILE_SIZE) {
      newErrors.productImage = "Image too large (max 5MB)";
    } else if (!ALLOWED_FILE_TYPES.includes(formData.productImage.type)) {
      newErrors.productImage = "Only JPG, PNG, or WEBP images are allowed";
    }

    if (formData.platformScreenShots.length > MAX_SCREENSHOTS) {
      newErrors.platformScreenShots = `Maximum ${MAX_SCREENSHOTS} screenshots allowed`;
    }

    formData.platformScreenShots.forEach((file, index) => {
      if (file.size > MAX_FILE_SIZE) {
        newErrors.platformScreenShots = `Screenshot ${index + 1} is too large (max 5MB)`;
      } else if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        newErrors.platformScreenShots = `Screenshot ${index + 1} must be JPG, PNG, or WEBP`;
      }
    });

    if (!formData.projectZipFile) {
      newErrors.projectZipFile = "ZIP file is required";
    } else if (
      !ALLOWED_ZIP_TYPES.includes(formData.projectZipFile.type) &&
      !formData.projectZipFile.name.endsWith(".zip")
    ) {
      newErrors.projectZipFile = "Only .zip files are allowed";
    } else if (formData.projectZipFile.size > MAX_ZIP_SIZE) {
      newErrors.projectZipFile = "ZIP file is too large (max 50MB)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "productImage" && files[0]) {
      const file = files[0];
      setFormData({ ...formData, productImage: file });
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else if (name === "platformScreenShots" && files) {
      const newScreens = Array.from(files);
      const allScreens = [...formData.platformScreenShots, ...newScreens];
      if (allScreens.length > MAX_SCREENSHOTS) {
        setErrors({
          ...errors,
          platformScreenShots: `You can only upload ${MAX_SCREENSHOTS} screenshots maximum`,
        });
        return;
      }
      setFormData({ ...formData, platformScreenShots: allScreens });

      Promise.all(
        allScreens.map((file) => {
          return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(file);
          });
        })
      ).then(setScreenshotsPreviews);
    } else if (name === "projectZipFile" && files[0]) {
      const zipFile = files[0];
      setFormData({ ...formData, projectZipFile: zipFile });
      setZipFileInfo({
        name: zipFile.name,
        size: (zipFile.size / 1024 / 1024).toFixed(2) + " MB",
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const removeScreenshot = (index) => {
    const updatedScreens = [...formData.platformScreenShots];
    updatedScreens.splice(index, 1);
    setFormData({ ...formData, platformScreenShots: updatedScreens });

    const updatedPreviews = [...screenshotsPreviews];
    updatedPreviews.splice(index, 1);
    setScreenshotsPreviews(updatedPreviews);
  };

  const removeZipFile = () => {
    setFormData({ ...formData, projectZipFile: null });
    setZipFileInfo(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Authentication required. Please log in.");
      return;
    }

    setLoading(true);
    setUploadProgress(0);

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key === "platformScreenShots") {
          value.forEach((file) => data.append("platformScreenShots", file));
        } else if (value !== null && value !== "") {
          data.append(key, value);
        }
      });

      const res = await axios.post(API_URL, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
        onUploadProgress: (progressEvent) => {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(percent);
        },
      });

      swal("Success", "Product uploaded successfully!", "success");
      toast.success(res.data.message);

      // Reset form
      setFormData({
        productName: "",
        productTitle: "",
        productDescription: "",
        productPrice: "",
        productCategory: "",
        productImage: null,
        platformScreenShots: [],
        topFeatures: "",
        requirements: "",
        projectZipFile: null,
      });
      setImagePreview(null);
      setScreenshotsPreviews([]);
      setZipFileInfo(null);
      setUploadProgress(0);
      navigate("/");
    } catch (err) {
      console.error("Upload error:", err);
      toast.error(err.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-8 mb-12">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Upload New Product</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Product Information Section */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Product Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
              <input
                type="text"
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                placeholder="e.g. Premium Dashboard Template"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition ${errors.productName ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.productName && <p className="mt-1 text-sm text-red-500">{errors.productName}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Title</label>
              <input
                type="text"
                name="productTitle"
                value={formData.productTitle}
                onChange={handleChange}
                placeholder="Short descriptive title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea
              name="productDescription"
              value={formData.productDescription}
              onChange={handleChange}
              placeholder="Detailed product description including features and benefits"
              rows={4}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition ${errors.productDescription ? "border-red-500" : "border-gray-300"}`}
            />
            {errors.productDescription && <p className="mt-1 text-sm text-red-500">{errors.productDescription}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price ($) *</label>
              <input
                type="number"
                name="productPrice"
                value={formData.productPrice}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition ${errors.productPrice ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.productPrice && <p className="mt-1 text-sm text-red-500">{errors.productPrice}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select
                name="productCategory"
                value={formData.productCategory}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition ${errors.productCategory ? "border-red-500" : "border-gray-300"}`}
              >
                <option value="">Select a category</option>
                <option value="Templates">Templates</option>
                <option value="Code">Code</option>
                <option value="Mobile App">Mobile App</option>
                <option value="UI/UX">UI/UX</option>
                <option value="Tools">Tools</option>
              </select>
              {errors.productCategory && <p className="mt-1 text-sm text-red-500">{errors.productCategory}</p>}
            </div>
          </div>
        </div>

        {/* Additional Information Section */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Additional Information</h3>
          
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Top Features</label>
            <textarea
              name="topFeatures"
              value={formData.topFeatures}
              onChange={handleChange}
              placeholder="List key features separated by commas (e.g. Responsive design, Dark mode, Customizable)"
              rows={2}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">System Requirements</label>
            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              placeholder="Minimum system requirements (e.g. Browser version, OS requirements)"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
        </div>

        {/* Media Upload Section */}
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Media Uploads</h3>
          
          {/* Main Product Image */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Main Product Image *</label>
            <div className="flex items-center gap-4">
              <label className="flex-1 cursor-pointer">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 transition">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <p className="mt-1 text-sm text-gray-600">Click to upload main product image</p>
                  <p className="text-xs text-gray-500">PNG, JPG, WEBP up to 5MB</p>
                </div>
                <input
                  type="file"
                  name="productImage"
                  onChange={handleChange}
                  accept="image/*"
                  className="hidden"
                />
              </label>
              {imagePreview && (
                <div className="flex-shrink-0">
                  <p className="text-sm text-gray-600 mb-1">Preview:</p>
                  <img src={imagePreview} alt="Product preview" className="h-24 w-24 object-cover rounded-md border" />
                </div>
              )}
            </div>
            {errors.productImage && <p className="mt-1 text-sm text-red-500">{errors.productImage}</p>}
          </div>

          {/* Screenshots */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Screenshots (Max {MAX_SCREENSHOTS})
            </label>
            <div className="flex items-center gap-4">
              <label className="flex-1 cursor-pointer">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 transition">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <p className="mt-1 text-sm text-gray-600">Click to upload screenshots</p>
                  <p className="text-xs text-gray-500">PNG, JPG, WEBP up to 5MB each</p>
                </div>
                <input
                  type="file"
                  name="platformScreenShots"
                  multiple
                  onChange={handleChange}
                  accept="image/jpeg, image/png, image/webp"
                  className="hidden"
                />
              </label>
            </div>
            {errors.platformScreenShots && <p className="mt-1 text-sm text-red-500">{errors.platformScreenShots}</p>}
            
            {screenshotsPreviews.length > 0 && (
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">
                  {screenshotsPreviews.length} {screenshotsPreviews.length === 1 ? 'screenshot' : 'screenshots'} selected
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({...formData, platformScreenShots: []});
                      setScreenshotsPreviews([]);
                    }}
                    className="ml-2 text-sm text-red-500 hover:text-red-700"
                  >
                    Clear all
                  </button>
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {screenshotsPreviews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={preview}
                        alt={`Screenshot ${index + 1}`}
                        className="w-full h-24 object-cover rounded-md border"
                      />
                      <button
                        type="button"
                        onClick={() => removeScreenshot(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ZIP File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Project ZIP File *</label>
            <div className="flex items-center gap-4">
              <label className="flex-1 cursor-pointer">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 transition">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                  </svg>
                  <p className="mt-1 text-sm text-gray-600">Click to upload project ZIP file</p>
                  <p className="text-xs text-gray-500">ZIP file up to 50MB</p>
                </div>
                <input
                  type="file"
                  name="projectZipFile"
                  onChange={handleChange}
                  accept=".zip,application/zip,application/x-zip-compressed"
                  className="hidden"
                />
              </label>
              {zipFileInfo && (
                <div className="flex-shrink-0">
                  <p className="text-sm text-gray-600 mb-1">Selected file:</p>
                  <div className="bg-white p-3 rounded-md border flex items-center gap-3">
                    <svg className="h-8 w-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-gray-700 truncate max-w-xs">{zipFileInfo.name}</p>
                      <p className="text-xs text-gray-500">{zipFileInfo.size}</p>
                    </div>
                    <button
                      type="button"
                      onClick={removeZipFile}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
            {errors.projectZipFile && <p className="mt-1 text-sm text-red-500">{errors.projectZipFile}</p>}
          </div>
        </div>

        {/* Upload Progress */}
        {uploadProgress > 0 && uploadProgress < 100 && (
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex justify-between text-sm text-blue-700 mb-2">
              <span>Uploading your product...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full bg-blue-100 rounded-full h-2.5">
              <div
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-6 rounded-lg text-white font-semibold text-lg shadow-md transition-colors ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Uploading...
              </div>
            ) : (
              "Upload Product"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadProduct;
