// import { useState, useEffect } from 'react';
// import Footer from './Footer';
// import Navbar from './Navbar';
// import { Button } from '../components/ui/button';
// import { CircleCheckBig, ShoppingBag, ShoppingCart } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel"
// import axios from 'axios';

// const SupportPage = () => {
//   const [activeTab, setActiveTab] = useState('item-details');
//   const [supportExtended, setSupportExtended] = useState(false);
//   const [productData, setProductData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();


//   const getProduct = async () => {
//   try {
//     const token = localStorage.getItem("token");

//     const response = await axios.get("http://localhost:3000/api/product/getAll", {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     if (response.data.success) {
//       console.log("Products fetched successfully", response.data.product );
//       // Do something with response.data.products
//        setProductData(response.data.product)
//     }
//   } catch (error) {
//     console.error("Error fetching products:", error);
//     alert("Failed to fetch products: " + (error.response?.data?.error || error.message));
//   }
// };
// useEffect(() => {
//   getProduct();
// }, []);

//   // useEffect(() => {
//   //   const fetchProductData = async () => {
//   //     try {
//   //       // Replace with your actual API endpoint
//   //       const response = await fetch('http://localhost:3000/api/product/getAll');
//   //       if (!response.ok) {
//   //         throw new Error('Failed to fetch product data');
//   //       }
//   //       const data = await response.json();
//   //       setProductData(data);
//   //     } catch (err) {
//   //       setError(err.message);
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchProductData();
//   // }, []);

//   const renderTabContent = () => {
//     if (loading) return <div className="p-4 sm:p-6 rounded-lg shadow-sm bg-white">Loading...</div>;
//     if (error) return <div className="p-4 sm:p-6 rounded-lg shadow-sm bg-white text-red-500">Error: {error}</div>;
//     if (!productData) return <div className="p-4 sm:p-6 rounded-lg shadow-sm bg-white">No product data available</div>;

//     switch (activeTab) {
//       case 'item-details':
//         return (
//           <div className="p-4 sm:p-6 rounded-lg shadow-sm bg-white">
//             <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Item Details</h2>
            
//             {/* Hero Image */}
//             <div className="mb-4 sm:mb-6">
//               <Carousel>
//                 <CarouselContent>
//                   {productData.images.map((img, index) => (
//                     <CarouselItem key={index}>
//                       <img src={img} alt={`Product image ${index + 1}`} className="w-full h-auto rounded-lg" />
//                     </CarouselItem>
//                   ))}
//                 </CarouselContent>
//               </Carousel>

//               <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-3 sm:mt-4">
//                 <Button onClick={() => navigate('/livepreview')} className="bg-sky-500 text-white px-4 sm:px-6 py-1 sm:py-2 rounded-md hover:bg-sky-600 transition-transform hover:scale-105 text-sm sm:text-base">
//                   Live Preview
//                 </Button>
//                 <Button className="bg-[#087096] text-white px-4 sm:px-6 py-1 sm:py-2 rounded-md hover:bg-[#065a7a] transition-transform hover:scale-105 text-sm sm:text-base">
//                   Screenshots
//                 </Button>
//                 <Button onClick={() => navigate('/livepreview')} className="bg-sky-500 text-white px-4 sm:px-6 py-1 sm:py-2 rounded-md hover:bg-sky-600 transition-transform hover:scale-105 text-sm sm:text-base">
//                   Video Preview
//                 </Button>
//               </div>
//             </div>

//             {/* Description */}
//             <div className="mb-6 sm:mb-8">
//               <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">About {productData.name}</h3>
//               <div className="space-y-3 sm:space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base">
//                 {productData.description.split('\n').map((paragraph, index) => (
//                   <p key={index}>{paragraph}</p>
//                 ))}
//               </div>
//             </div>

//             {/* Screenshots Gallery */}
//             <div className="mb-8 sm:mb-10">
//               <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Platform Screenshots</h3>
//               <div className="grid grid-cols-1 gap-3 sm:gap-4">
//                 {productData.screenshots.map((img, index) => (
//                   <div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow">
//                     <img 
//                       src={img} 
//                       alt={`${productData.name} Screenshot ${index + 1}`} 
//                       className="w-full h-auto object-cover hover:scale-105 transition-transform cursor-zoom-in"
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Features Section */}
//             <div>
//               <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 pb-2 border-b">Top Features</h3>
//               <div className="grid grid-cols-1 gap-4 sm:gap-6">
//                 {productData.features.map((feature, index) => (
//                   <div key={index} className="flex items-start">
//                     <span className="text-green-500 mr-2">✓</span>
//                     <ul className="text-gray-700 text-sm sm:text-base">{feature}</ul>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Requirements */}
//             <div className='mt-8 sm:mt-10 gap-3'>
//               <h2 className='font-bold text-2xl sm:text-[30px]'>Requirements</h2>
//               <hr className='my-2 sm:my-3'/>
              
//               {productData.requirements.map((requirement, index) => (
//                 <div key={index} className='mt-3 sm:mt-5'>
//                   <h5 className='font-semibold text-blue-400 text-lg'>{requirement.title}</h5>
//                   <ul className="list-disc pl-5 space-y-1 mt-2 text-sm sm:text-base">
//                     {requirement.items.map((item, i) => (
//                       <li key={i}>{item}</li>
//                     ))}
//                   </ul>
//                 </div>
//               ))}
//             </div>

//             {/* NEWS AND Updates */}
//             <div className='mt-8 sm:mt-10'>
//               <h1 className='text-lg sm:text-[20px]'>News And Updates</h1>
//               <hr className='my-2 sm:my-3'/>
//               <a href={productData.newsLink} target="_blank" rel="noopener noreferrer">
//                 <img className='mt-3 sm:mt-5' src={productData.newsImage} alt="News and updates" />
//               </a>
//             </div>

//             {/* Demo and Documentation */}
//             <div className="mb-8 sm:mb-10">
//               <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 pb-2 border-b">Demo and Documentation</h3>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
//                 {/* User Panel */}
//                 <div className="border border-gray-200 rounded-lg p-4 sm:p-5 bg-gray-50">
//                   <h4 className="font-medium text-blue-600 mb-2 sm:mb-3 text-base sm:text-lg flex items-center">
//                     <span className="mr-2">👤</span>
//                     User Panel Access
//                   </h4>
//                   <div className="space-y-2 sm:space-y-3">
//                     <div className="flex flex-col sm:flex-row items-start">
//                       <span className="text-gray-600 w-20">URL:</span>
//                       <div>
//                         <a href={productData.demo.user.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center text-sm sm:text-base">
//                           {productData.demo.user.url} <span className="ml-1">↗</span>
//                         </a>
//                       </div>
//                     </div>
//                     <div className="flex flex-col sm:flex-row items-start">
//                       <span className="text-gray-600 w-20">Email:</span>
//                       <div className="flex items-center">
//                         <span className="font-mono bg-gray-100 px-2 sm:px-3 py-1 rounded text-gray-800 text-xs sm:text-sm">
//                           {productData.demo.user.email}
//                         </span>
//                         <button onClick={() => {
//                           navigator.clipboard.writeText(productData.demo.user.email);
//                           alert('Email copied to clipboard!');
//                         }} className="ml-2 text-gray-500 hover:text-blue-600">
//                           ⎘
//                         </button>
//                       </div>
//                     </div>
//                     <div className="flex flex-col sm:flex-row items-start">
//                       <span className="text-gray-600 w-20">Password:</span>
//                       <div className="flex items-center">
//                         <span className="font-mono bg-gray-100 px-2 sm:px-3 py-1 rounded text-gray-800 text-xs sm:text-sm">
//                           {productData.demo.user.password}
//                         </span>
//                         <button onClick={() => {
//                           navigator.clipboard.writeText(productData.demo.user.password);
//                           alert('Password copied to clipboard!');
//                         }} className="ml-2 text-gray-500 hover:text-blue-600">
//                           ⎘
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Admin Panel */}
//                 <div className="border border-gray-200 rounded-lg p-4 sm:p-5 bg-gray-50">
//                   <h4 className="font-medium text-blue-600 mb-2 sm:mb-3 text-base sm:text-lg flex items-center">
//                     <span className="mr-2">🔑</span>
//                     Admin Panel Access
//                   </h4>
//                   <div className="space-y-2 sm:space-y-3">
//                     <div className="flex flex-col sm:flex-row">
//                       <span className="text-gray-600 w-20">URL:</span>
//                       <div>
//                         <a href={productData.demo.admin.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center text-sm sm:text-base">
//                           {productData.demo.admin.url} <span className="ml-1">↗</span>
//                         </a>
//                       </div>
//                     </div>
//                     <div className="flex flex-col sm:flex-row">
//                       <span className="text-gray-600 w-20">Email:</span>
//                       <div className="flex items-center">
//                         <span className="font-mono bg-gray-100 px-2 sm:px-3 py-1 rounded text-gray-800 text-xs sm:text-sm">
//                           {productData.demo.admin.email}
//                         </span>
//                         <button onClick={() => {
//                           navigator.clipboard.writeText(productData.demo.admin.email);
//                           alert('Email copied to clipboard!');
//                         }} className="ml-2 text-gray-500 hover:text-blue-600">
//                           ⎘
//                         </button>
//                       </div>
//                     </div>
//                     <div className="flex flex-col sm:flex-row items-start">
//                       <span className="text-gray-600 w-20">Password:</span>
//                       <div className="flex items-center">
//                         <span className="font-mono bg-gray-100 px-2 sm:px-3 py-1 rounded text-gray-800 text-xs sm:text-sm">
//                           {productData.demo.admin.password}
//                         </span>
//                         <button onClick={() => {
//                           navigator.clipboard.writeText(productData.demo.admin.password);
//                           alert('Password copied to clipboard!');
//                         }} className="ml-2 text-gray-500 hover:text-blue-600">
//                           ⎘
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* ChangeLogs */}
//             <div className='mt-6 sm:mt-9'>
//               <h2 className='text-xl sm:text-[30px]'>ChangeLogs</h2>
//               <hr className='my-2 sm:my-3'/>
//               <div className="bg-white p-4 sm:p-6 rounded-lg">
//                 {productData.changelogs.map((log, index) => (
//                   <div key={index} className="mb-4 sm:mb-6">
//                     <h1 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{log.version}</h1>
//                     <div className="space-y-2 sm:space-y-3">
//                       {log.changes.map((change, i) => (
//                         <p key={i} className={`${change.type === 'new' ? 'text-green-600' : 
//                                               change.type === 'update' ? 'text-blue-600' : 
//                                               'text-red-600'} font-medium text-sm sm:text-base`}>
//                           [{change.type.toUpperCase()}] {change.description}
//                         </p>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* More items from Author */}
//             <div>
//               <div className='mt-4 sm:mt-6'>
//                 <h2 className='mb-3 sm:mb-5 font-semibold text-lg sm:text-[20px]'>More items by {productData.author}:</h2>
//                 <div className='grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4'>
//                   {productData.relatedProducts.map((product, index) => (
//                     <Button key={index} className="p-1 sm:p-2">
//                       <img src={product.image} alt={product.name} className="w-full h-auto"/>
//                     </Button>
//                   ))}
//                 </div>
//               </div>
//             </div>
            
//             <div className="text-blue-800 mt-8 sm:mt-20 text-sm sm:text-base">
//               <a href={productData.authorPortfolioLink}>view more from author</a>
//             </div>
//           </div>
//         );
      
//       case 'reviews':
//         return (
//           <div className="p-4 sm:p-6 bg-white rounded-lg shadow-sm">
//             <h1 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">{productData.reviews.length} Reviews</h1>
            
//             <div className="space-y-4 sm:space-y-6">
//               {productData.reviews.map((review, index) => (
//                 <div key={index} className="shadow-md p-3 pb-4">
//                   <div className="flex items-center mb-1">
//                     <span className="text-yellow-400 text-base sm:text-lg">
//                       {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
//                     </span>
//                     <span className="ml-2 text-gray-600 text-sm sm:text-base">for {review.category}</span>
//                   </div>
//                   <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by {review.author} {review.date}</p>
//                   {review.comment && <p className="text-gray-700 text-sm sm:text-base">{review.comment}</p>}
//                 </div>
//               ))}
//             </div>
//           </div>
//         );
     
//       case 'comments':
//         return (
//           <div className="p-4 sm:p-6 bg-white rounded-lg shadow-sm">
//             <h1 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Comments</h1>
            
//             <div className="space-y-4 sm:space-y-6">
//               {productData.comments.map((comment, index) => (
//                 <div key={index} className="shadow-md p-3 pb-4">
//                   <div className="flex items-center mb-1">
//                     <span className="w-8 h-8 sm:w-10 sm:h-10">
//                       <img className='h-full rounded-full' src={comment.avatar} alt={comment.author} />
//                     </span>
//                     <span className="ml-2 text-gray-600 text-sm sm:text-base">{comment.author}</span>
//                   </div>
//                   <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by {comment.by}</p>
//                   <p className="text-xs sm:text-sm text-blue-700 mb-2 sm:mb-4">{comment.date}</p>
//                   <p className="text-gray-700 text-sm sm:text-base">{comment.text}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         );
      
//       case 'support':
//         return (
//           <>
//             <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-4 sm:mb-6">
//               <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{productData.author} supports this item</h2>
//               <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">
//                 {productData.support.responseTime}
//               </p>
              
//               <button className="px-3 sm:px-4 py-1 sm:py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm sm:text-base mb-4 sm:mb-6">
//                 Contact the author
//               </button>
              
//               <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">
//                 {productData.support.description}
//               </p>
              
//               <h3 className="font-bold mb-2 text-sm sm:text-base">Item support includes:</h3>
//               <ul className="space-y-2 text-gray-600 text-sm sm:text-base">
//                 {productData.support.includes.map((item, index) => (
//                   <li key={index} className="flex items-start">
//                     <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                     </svg>
//                     <span>{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
            
//             <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
//               <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Item support does not include:</h2>
//               <ul className="space-y-2 text-gray-600 text-sm sm:text-base">
//                 {productData.support.excludes.map((item, index) => (
//                   <li key={index} className="flex items-start">
//                     <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                     </svg>
//                     <span>{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <>  
//       <Navbar />
//       <div className="max-w-full lg:max-w-[90%] xl:max-w-[80%] mt-[100px] sm:mt-[120px] md:mt-[140px] lg:mt-[160px] mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8">
//         {/* Header Section */}
//         <div className="mb-6 sm:mb-8">
//           <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-[#454545] font-mono">
//             Support for {productData?.name || 'Product'}
//           </h1>
//           {productData && (
//             <div className="flex flex-wrap items-center text-gray-600 text-xs sm:text-sm gap-2 sm:gap-3 mb-3 sm:mb-4">
//               <span className='text-blue-600 cursor-pointer' onClick={()=> navigate('/author')}>By {productData.author}</span>
//               <span className='text-red-800 font-semibold flex items-center'> 
//                 <ShoppingCart className='w-3 h-3 sm:w-4 sm:h-4 mr-1' /> 
//                 {productData.sales} sales
//               </span>
//               <span className="text-green-600 font-semibold flex items-center"> 
//                 <CircleCheckBig className='w-3 h-3 sm:w-4 sm:h-4 mr-1' /> 
//                 {productData.updateStatus}
//               </span>
//             </div>
//           )}
          
//           {/* Navigation Tabs */}
//           <div className="flex overflow-x-auto border-b scrollbar-hide">
//             <button
//               onClick={() => setActiveTab('item-details')}
//               className={`px-3 py-2 text-sm sm:text-base font-medium whitespace-nowrap ${activeTab === 'item-details' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
//             >
//               Item Details
//             </button>
//             <button
//               onClick={() => setActiveTab('reviews')}
//               className={`px-3 py-2 text-sm sm:text-base font-medium whitespace-nowrap ${activeTab === 'reviews' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
//             >
//               Reviews ★★★★ {productData?.rating || '5.00'}
//             </button>
//             <button
//               onClick={() => setActiveTab('comments')}
//               className={`px-3 py-2 text-sm sm:text-base font-medium whitespace-nowrap ${activeTab === 'comments' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
//             >
//               Comments
//             </button>
//             <button
//               onClick={() => setActiveTab('support')}
//               className={`px-3 py-2 text-sm sm:text-base font-medium whitespace-nowrap ${activeTab === 'support' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
//             >
//               Support
//             </button>
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {/* Left Column - Dynamic Content */}
//           <div className="lg:col-span-2">
//             {renderTabContent()}
//           </div>
          
//           {/* Right Column - Pricing (Static) */}
//           {productData && (
//             <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 h-fit lg:sticky lg:top-4 order-first lg:order-last">
//               <div className="mb-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <h3 className="font-bold text-sm sm:text-base">Regular License</h3>
//                   <button className="text-gray-500 hover:text-gray-700">
//                     <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                     </svg>
//                   </button>
//                 </div>
//                 <div className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">${productData.price}</div>
                
//                 <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
//                   {productData.licenseFeatures.map((feature, index) => (
//                     <li key={index} className="flex items-start">
//                       <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                       </svg>
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
                
//                 <div className="mb-4 sm:mb-6">
//                   <label className="flex items-center cursor-pointer text-xs sm:text-sm">
//                     <input 
//                       type="checkbox" 
//                       className="form-checkbox h-4 w-4 sm:h-5 sm:w-5 text-blue-600 rounded"
//                       checked={supportExtended}
//                       onChange={() => setSupportExtended(!supportExtended)}
//                     />
//                     <span className="ml-2">Extend support to 12 months</span>
//                     <span className="ml-auto font-bold">${productData.extendedSupportPrice}</span>
//                   </label>
//                   <div className="text-xs sm:text-sm text-gray-500 mt-1 line-through">${productData.extendedSupportOriginalPrice}</div>
//                 </div>
                
//                 <button className="w-full py-2 sm:py-3 bg-[#087096] text-white font-bold rounded-md hover:bg-blue-700 mb-3 sm:mb-4 text-sm sm:text-base">
//                   Add to Cart
//                 </button>
                
//                 <p className="text-xs text-gray-500 text-center">
//                   Price is in US dollars and excludes tax and handling fees
//                 </p>
//               </div>
//               <div className='container p-2 bg-gray-100 '>
//                 <h2 className='text-center font-bold'>{productData.author}</h2>
//                 <img src={productData.authorBadges.banner} alt="Author banner" />
//                 <div className='ml-20 flex '>
//                   {productData.authorBadges.badges.map((badge, index) => (
//                     <img key={index} className='h-8 w-10' src={badge} alt="Author badge" />
//                   ))}
//                 </div>
                
//                 <Button 
//                   onClick={() => navigate("/author")} 
//                   className="text-center mt-5 mb-2 rounded-xl p-2 ml-20 cursor-pointer bg-gray-200"
//                 >
//                   View Portfolio
//                 </Button>
//               </div>
              
//               {/* Product Attributes */}
//               <div className="mt-8 pt-6 border-t flex flex-col border-gray-200">
//                 <div className="text-sm text-gray-700 space-y-3">
//                   <h2 className="font-bold text-base">{productData.author}</h2>
                  
//                   {productData.attributes.map((attr, index) => (
//                     <div key={index}>
//                       <p className="font-medium">{attr.label}</p>
//                       <p className='text-blue-600'>{attr.value}</p>
//                     </div>
//                   ))}
                  
//                   <div className="pt-4 border-t border-gray-200">
//                     <p className="text-xs text-gray-500">Fewer Attributes</p>
//                     <p className="text-xs text-gray-500 mt-1">© All Rights Reserved {productData.author}</p>
//                     <p className="text-xs text-gray-500">Contact the Envato Market Help Team</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };
// export default SupportPage;

//11.07.25
// import { useState, useEffect } from 'react';
// import Footer from './Footer';
// import Navbar from './Navbar';
// import { Button } from '../components/ui/button';
// import { CircleCheckBig, ShoppingBag, ShoppingCart } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel"
// import axios from 'axios';
// import { useParams } from 'react-router-dom';

// const SupportPage = () => {
//   const [activeTab, setActiveTab] = useState('item-details');
//   const [supportExtended, setSupportExtended] = useState(false);
//   const [productData, setProductData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();
//    const {id} = useParams()
   
//   const getProduct = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await axios.get(`http://localhost:3000/api/product/getproduct/${id}`, {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });


//     if (response.data.success && response.data.product) {
//   setProductData(response.data.product);
// } else {
//   setError("Product not found");
// }

//     } catch (error) {
//       console.error("Error fetching products:", error);
//       setError(error.response?.data?.error || error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getProduct();
//   }, []);


//   const screenshots = (() => {
//   const raw = productData?.platformScreenShots;

//   if (!raw) return [];

//   if (Array.isArray(raw)) return raw;

//   if (typeof raw === 'string') {
//     try {
//       // Try parsing as JSON string
//       const parsed = JSON.parse(raw);
//       if (Array.isArray(parsed)) return parsed;

//       // If it's comma-separated like "img1.png,img2.png"
//       return raw.split(',').map(str => str.trim());
//     } catch {
//       // If JSON.parse fails, fallback to comma split
//       return raw.split(',').map(str => str.trim());
//     }
//   }

//   return [];
// })();


//   const renderTabContent = () => {
//     if (loading) return <div className="p-4 sm:p-6 rounded-lg shadow-sm bg-white">Loading...</div>;
//     if (error) return <div className="p-4 sm:p-6 rounded-lg shadow-sm bg-white text-red-500">Error: {error}</div>;
//     if (!productData) return <div className="p-4 sm:p-6 rounded-lg shadow-sm bg-white">No product data available</div>;

//     // Safely access nested properties with optional chaining and provide fallbacks
//     const safeProduct = {
//       name: productData?.productName || 'Product',
//       description: productData?.productDescription || 'No description available',
//       author: 'Vironeer', // Default value since not in your API response
//       sales: 72, // Default value
//       updateStatus: 'Recently Updated', // Default value
//       rating: '5.00', // Default value
//       price: productData?.productPrice || '49', // Default value
//       images: productData?.productImage ? [productData.productImage] : [],
//       screenshots: productData?.platformScreenShots || [],
//       features: productData?.topFeatures ? productData.topFeatures.split(',') : [],
//       requirements: [
//         {
//           title: 'Server Requirements',
//           items: productData?.requirements ? productData.requirements.split('\n') : []
//         }
//       ],
//       // ... other properties with safe defaults
//     };

//     switch (activeTab) {
//       case 'item-details':
//         return (
//           <div className="p-4 sm:p-6 rounded-lg shadow-sm bg-white">
//             <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Item Details</h2>
            
//             {/* Hero Image - Safely render */}
//             <div className="mb-4 sm:mb-6">
//               {safeProduct.images.length > 0 ? (
//                 <Carousel>
//                   <CarouselContent>
//                     {safeProduct.images.map((img, index) => (
//                       <CarouselItem key={index}>
//                         <img src={`http://localhost:3000/uploads/${img}`} alt={`Product image ${index + 1}`} className="w-full h-auto rounded-lg" />
//                       </CarouselItem>
//                     ))}
//                   </CarouselContent>
//                 </Carousel>
//               ) : (
//                 <div className="bg-gray-100 h-64 flex items-center justify-center rounded-lg">
//                   <span>No images available</span>
//                 </div>
//               )}

//               <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-3 sm:mt-4">
//                 <Button onClick={() => navigate('/livepreview')} className="bg-sky-500 text-white px-4 sm:px-6 py-1 sm:py-2 rounded-md hover:bg-sky-600 transition-transform hover:scale-105 text-sm sm:text-base">
//                   Live Preview
//                 </Button>
//                 <Button className="bg-[#087096] text-white px-4 sm:px-6 py-1 sm:py-2 rounded-md hover:bg-[#065a7a] transition-transform hover:scale-105 text-sm sm:text-base">
//                   Screenshots
//                 </Button>
//                 <Button onClick={() => navigate('/livepreview')} className="bg-sky-500 text-white px-4 sm:px-6 py-1 sm:py-2 rounded-md hover:bg-sky-600 transition-transform hover:scale-105 text-sm sm:text-base">
//                   Video Preview
//                 </Button>
//               </div>
//             </div>

//             {/* Description - Safely render */}
//             <div className="mb-6 sm:mb-8">
//               <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">About {safeProduct.name}</h3>
//               <div className="space-y-3 sm:space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base">
//                 {safeProduct.description.split('\n').map((paragraph, index) => (
//                   <p key={index}>{paragraph}</p>
//                 ))}
//               </div>
//             </div>

//             {/* Screenshots Gallery - Safely render */}
  
//             {screenshots.length > 0 ? (
//   <div className="grid grid-cols-1 gap-3 sm:gap-4">
//     {screenshots.map((img, index) => (
//       <div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow">
//         <img 
//           src={`http://localhost:3000/uploads/${img}`} 
//           alt={`Screenshot ${index + 1}`} 
//           className="w-full h-auto object-cover hover:scale-105 transition-transform cursor-zoom-in"
//         />
//       </div>
//     ))}
//   </div>
//             ) : (
//              <div className="bg-gray-100 p-8 text-center rounded-lg">
//     No screenshots available
//               </div>
//                  )}

//  {/* Features Section - Safely render */}
//       <div>
//   <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 pb-2 border-b">Top Features</h3>
  
//   {safeProduct.features.length > 0 ? (
//     <div className="grid grid-cols-1 gap-4 sm:gap-6">
//       {safeProduct.features.map((feature, index) => (
//         <div key={index} className="flex items-start">
//           <span className="text-green-500 mr-2">✓</span>
//           <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
//         </div>
//       ))}
//     </div>
//   ) : (
//     <div className="text-gray-500">No features listed</div>
//   )}
// </div>


//             {/* Requirements - Safely render */}
//             <div className='mt-8 sm:mt-10 gap-3'>
//               <h2 className='font-bold text-2xl sm:text-[30px]'>Requirements</h2>
//               <hr className='my-2 sm:my-3'/>
              
//               {safeProduct.requirements.map((requirement, index) => (
//                 <div key={index} className='mt-3 sm:mt-5'>
//                   <h5 className='font-semibold text-blue-400 text-lg'>{requirement.title}</h5>
//                   {requirement.items.length > 0 ? (
//                     <ul className="list-disc pl-5 space-y-1 mt-2 text-sm sm:text-base">
//                       {requirement.items.map((item, i) => (
//                         <li key={i}>{item}</li>
//                       ))}
//                     </ul>
//                   ) : (
//                     <div className="text-gray-500">No requirements listed</div>
//                   )}
//                 </div>
//               ))}
//             </div>

//             {/* Other sections would follow the same pattern */}

//           </div>
//         );
      
//       case 'reviews':
//         return (
//           <div className="p-4 sm:p-6 bg-white rounded-lg shadow-sm">
//             <h1 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">{productData.reviews.length} Reviews</h1>
            
//             <div className="space-y-4 sm:space-y-6">
//               {productData.reviews.map((review, index) => (
//                 <div key={index} className="shadow-md p-3 pb-4">
//                   <div className="flex items-center mb-1">
//                     <span className="text-yellow-400 text-base sm:text-lg">
//                       {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
//                     </span>
//                     <span className="ml-2 text-gray-600 text-sm sm:text-base">for {review.category}</span>
//                   </div>
//                   <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by {review.author} {review.date}</p>
//                   {review.comment && <p className="text-gray-700 text-sm sm:text-base">{review.comment}</p>}
//                 </div>
//               ))}
//             </div>
//           </div>
//         );
     
//       case 'comments':
//         return (
//           <div className="p-4 sm:p-6 bg-white rounded-lg shadow-sm">
//             <h1 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Comments</h1>
            
//             <div className="space-y-4 sm:space-y-6">
//               {productData.comments.map((comment, index) => (
//                 <div key={index} className="shadow-md p-3 pb-4">
//                   <div className="flex items-center mb-1">
//                     <span className="w-8 h-8 sm:w-10 sm:h-10">
//                       <img className='h-full rounded-full' src={comment.avatar} alt={comment.author} />
//                     </span>
//                     <span className="ml-2 text-gray-600 text-sm sm:text-base">{comment.author}</span>
//                   </div>
//                   <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by {comment.by}</p>
//                   <p className="text-xs sm:text-sm text-blue-700 mb-2 sm:mb-4">{comment.date}</p>
//                   <p className="text-gray-700 text-sm sm:text-base">{comment.text}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         );
      
//       case 'support':
//         return (
//           <>
//             <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-4 sm:mb-6">
//               <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{productData.author} supports this item</h2>
//               <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">
//                 {productData.support.responseTime}
//               </p>
              
//               <button className="px-3 sm:px-4 py-1 sm:py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm sm:text-base mb-4 sm:mb-6">
//                 Contact the author
//               </button>
              
//               <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">
//                 {productData.support.description}
//               </p>
              
//               <h3 className="font-bold mb-2 text-sm sm:text-base">Item support includes:</h3>
//               <ul className="space-y-2 text-gray-600 text-sm sm:text-base">
//                 {productData.support.includes.map((item, index) => (
//                   <li key={index} className="flex items-start">
//                     <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                     </svg>
//                     <span>{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
            
//             <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
//               <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Item support does not include:</h2>
//               <ul className="space-y-2 text-gray-600 text-sm sm:text-base">
//                 {productData.support.excludes.map((item, index) => (
//                   <li key={index} className="flex items-start">
//                     <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                     </svg>
//                     <span>{item}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </>
//         );

//       default:
//         return null;
//     }
//   };

//   return (
//     <>  
//       <Navbar />
//       <div className="max-w-full lg:max-w-[90%] xl:max-w-[80%] mt-[60px] sm:mt-[60px] md:mt-[40px] lg:mt-[60px] mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8">
//         {/* Header Section */}
//         <div className="mb-6 sm:mb-8">
//           <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-[#454545] font-mono">
//             Support for {productData?.productName || 'Product'}
//           </h1>
          
//           <div className="flex flex-wrap items-center text-gray-600 text-xs sm:text-sm gap-2 sm:gap-3 mb-3 sm:mb-4">
//             <span className='text-blue-600 cursor-pointer' onClick={()=> navigate('/author')}>
//               By {productData?.author || 'Author'}
//             </span>
//             <span className='text-red-800 font-semibold flex items-center'> 
//               <ShoppingCart className='w-3 h-3 sm:w-4 sm:h-4 mr-1' /> 
//               {productData?.sales || '0'} sales
//             </span>
//             <span className="text-green-600 font-semibold flex items-center"> 
//               <CircleCheckBig className='w-3 h-3 sm:w-4 sm:h-4 mr-1' /> 
//               {productData?.updateStatus || 'Recently Updated'}
//             </span>
//           </div>
          
//           {/* Navigation Tabs */}
//           <div className="flex overflow-x-auto border-b scrollbar-hide">
//             {/* ... tabs remain the same ... */}
//           </div>
//         </div>

//         {/* Content Area */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {/* Left Column - Dynamic Content */}
//           <div className="lg:col-span-2">
//             {renderTabContent()}
//           </div>
          
//           {/* Right Column - Pricing (Static) */}
//                    {productData && (
//             <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 h-fit lg:sticky lg:top-4 order-first lg:order-last">
//               <div className="mb-4">
//                 <div className="flex justify-between items-center mb-2">
//                   <h3 className="font-bold text-sm sm:text-base">Regular License</h3>
//                   <button className="text-gray-500 hover:text-gray-700">
//                     <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                     </svg>
//                   </button>
//                 </div>
//                 <div className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">${productData.price}</div>
                
//                 <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
//                   {productData.licenseFeatures.map((feature, index) => (
//                     <li key={index} className="flex items-start">
//                       <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                       </svg>
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
                
//                 <div className="mb-4 sm:mb-6">
//                   <label className="flex items-center cursor-pointer text-xs sm:text-sm">
//                     <input 
//                       type="checkbox" 
//                       className="form-checkbox h-4 w-4 sm:h-5 sm:w-5 text-blue-600 rounded"
//                       checked={supportExtended}
//                       onChange={() => setSupportExtended(!supportExtended)}
//                     />
//                     <span className="ml-2">Extend support to 12 months</span>
//                     <span className="ml-auto font-bold">${productData.extendedSupportPrice}</span>
//                   </label>
//                   <div className="text-xs sm:text-sm text-gray-500 mt-1 line-through">${productData.extendedSupportOriginalPrice}</div>
//                 </div>
                
//                 <button className="w-full py-2 sm:py-3 bg-[#087096] text-white font-bold rounded-md hover:bg-blue-700 mb-3 sm:mb-4 text-sm sm:text-base">
//                   Add to Cart
//                 </button>
                
//                 <p className="text-xs text-gray-500 text-center">
//                   Price is in US dollars and excludes tax and handling fees
//                 </p>
//               </div>
//               <div className='container p-2 bg-gray-100 '>
//                 <h2 className='text-center font-bold'>{productData.author}</h2>
//                 <img src={productData.authorBadges.banner} alt="Author banner" />
//                 <div className='ml-20 flex '>
//                   {productData.authorBadges.badges.map((badge, index) => (
//                     <img key={index} className='h-8 w-10' src={badge} alt="Author badge" />
//                   ))}
//                 </div>
                
//                 <Button 
//                   onClick={() => navigate("/author")} 
//                   className="text-center mt-5 mb-2 rounded-xl p-2 ml-20 cursor-pointer bg-gray-200"
//                 >
//                   View Portfolio
//                 </Button>
//               </div>
              
//               {/* Product Attributes */}
//               <div className="mt-8 pt-6 border-t flex flex-col border-gray-200">
//                 <div className="text-sm text-gray-700 space-y-3">
//                   <h2 className="font-bold text-base">{productData.author}</h2>
                  
//                   {productData.attributes.map((attr, index) => (
//                     <div key={index}>
//                       <p className="font-medium">{attr.label}</p>
//                       <p className='text-blue-600'>{attr.value}</p>
//                     </div>
//                   ))}
                  
//                   <div className="pt-4 border-t border-gray-200">
//                     <p className="text-xs text-gray-500">Fewer Attributes</p>
//                     <p className="text-xs text-gray-500 mt-1">© All Rights Reserved {productData.author}</p>
//                     <p className="text-xs text-gray-500">Contact the Envato Market Help Team</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default SupportPage;