
import { useState, useEffect } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import { Button } from '../components/ui/button';
import { CircleCheckBig, ShoppingCart, Star, ChevronRight, Check } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import axios from 'axios';

const SupportPage = () => {
  const [activeTab, setActiveTab] = useState('item-details');
  const [supportExtended, setSupportExtended] = useState(false);
  const [added, setAdded] = useState(false);
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const user_id = id
  console.log(user_id);
  
  

  useEffect(() => {
    window.scrollTo(0, 0);
    getProduct();
  }, []);


 
  

  // const handleAddToCart = async () => {

  //   if (loading || added) return;

  //   setLoading(true);

  //   try {
  //     const res = await axios.post("http://localhost:3000/api/cart/add", {
  //       product_id: productId,
  //       quantity: 1,
  //       user_id: userId, 
  //     });

  //     if (res.data.success) {
  //       setAdded(true);
  //     } else {
  //       // handle error (optional toast/swal)
  //     }
  //   } catch (error) {
  //     console.error("Add to cart failed", error);
  //   }

  //   setLoading(false);
  // };

const handleAddToCart = async () => {
  const token = localStorage.getItem("token");
  if (loading || added) return;

  setLoading(true);

  try {
    const productId = productData?.id;
console.log(productId);

    if (!productId) {
      console.error("Product ID is missing");
      setLoading(false);
      return;
    }

   const res = await axios.post(
  "http://localhost:3000/api/cart/add",
  {
    product_id: productId,
    quantity: 1,
  },
  {
    headers: {
      Authorization: `Bearer ${token}`, // ✅ This is required for protected routes
    },
  }
);

    if (res.data.success) {
      setAdded(true);
      alert("Item added To Your Cart")
      navigate(`/cart`)
    } else {
      console.error("Add to cart failed:", res.data);
    }
  } catch (error) {
    console.error("Add to cart error:", error);
  }

  setLoading(false);
};


  const getProduct = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`http://localhost:3000/api/product/getproduct/${id}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success && response.data.product) {
        setProductData(response.data.product);
      } else {
        setError("Product not found");
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      setError(error.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  const screenshots = (() => {
    const raw = productData?.platformScreenShots;
    if (!raw) return [];
    if (Array.isArray(raw)) return raw;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    } catch {}
    return typeof raw === 'string' ? raw.split(',').map(s => s.trim()) : [];
  })();

  const renderTabContent = () => {
    if (loading) {
      return (
        <div className="p-10 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-sm text-gray-500">Loading...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="p-6 bg-white rounded-lg shadow-md">
          <div className="text-red-600 p-4 bg-red-50 rounded-md border border-red-100">
            <h3 className="font-bold mb-2">Error Loading Product</h3>
            <p>{error}</p>
          </div>
        </div>
      );
    }

    if (!productData) {
      return (
        <div className="p-6 bg-white rounded-lg shadow-md">
          <div className="text-gray-600 p-4 bg-gray-50 rounded-md border border-gray-200">
            No product data available
          </div>
        </div>
      );
    }

    const safeProduct = {
      name: productData.productName || 'Product',
      description: productData.productDescription || 'No description available.',
      images: productData.productImage ? [productData.productImage] : [],
      features: productData.topFeatures?.split(',') || [],
      requirements: [{
        title: 'Server Requirements',
        items: productData.requirements?.split('\n') || []
      }],
      price: productData.productPrice || 49,
      reviews: productData.reviews || [],
      comments: productData.comments || [],
      licenseFeatures: productData.licenseFeatures || [],
      support: productData.support || { includes: [], excludes: [], responseTime: '', description: '' },
      authorBadges: productData.authorBadges || { banner: '', badges: [] },
      author: productData.author || 'Author',
      sales: productData.sales || 0,
      updateStatus: productData.updateStatus || 'Recently Updated',
      extendedSupportPrice: productData.extendedSupportPrice || '0',
      extendedSupportOriginalPrice: productData.extendedSupportOriginalPrice || '0',
      attributes: productData.attributes || [],
    };

    switch (activeTab) {
      case 'item-details':
        return (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <Carousel className="rounded-lg overflow-hidden border border-gray-200">
                <CarouselContent>
                  {safeProduct.images.map((img, idx) => (
                    <CarouselItem key={idx}>
                      <img 
                        src={`http://localhost:3000/uploads/${img}`} 
                        alt={`Product ${idx}`} 
                        className="w-full h-auto object-cover"
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>

              <div className="flex flex-wrap gap-3 mt-6">
                <Button 
                  onClick={() => navigate(`/livepreview/${id}`)}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
                >
                  Live Preview <ChevronRight size={16} />
                </Button>
                <Button className="flex items-center gap-2 bg-gray-100 text-gray-800 hover:bg-gray-200">
                  Screenshots <ChevronRight size={16} />
                </Button>
                <Button 
                  onClick={() => navigate(`/livepreview/${id}`)}
                  className="flex items-center gap-2 bg-gray-100 text-gray-800 hover:bg-gray-200"
                >
                  Video Preview <ChevronRight size={16} />
                </Button>
              </div>

              <h2 className="text-2xl font-bold mt-8 text-gray-800">About {safeProduct.name}</h2>
              <p className="mt-3 text-gray-600 whitespace-pre-line leading-relaxed">
                {safeProduct.description}
              </p>

              {safeProduct.features.length > 0 && (
                <>
                  <h3 className="mt-8 text-xl font-semibold text-gray-800">Top Features</h3>
                  <ul className="mt-3 space-y-2 text-gray-700">
                    {safeProduct.features.map((f, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="text-green-500 mt-1 mr-2 flex-shrink-0" size={16} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {screenshots.length > 0 && (
                <>
                  <h3 className="mt-8 text-xl font-semibold text-gray-800">Screenshots</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    {screenshots.map((img, i) => (
                      <img 
                        key={i} 
                        className="rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow" 
                        src={`http://localhost:3000/uploads/${img}`} 
                        alt={`Screenshot ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}

              {safeProduct.requirements.length > 0 && safeProduct.requirements[0].items.length > 0 && (
                <>
                  <h3 className="mt-8 text-xl font-semibold text-gray-800">Requirements</h3>
                  {safeProduct.requirements.map((req, i) => (
                    <div key={i} className="mt-3">
                      <p className="text-blue-600 font-medium">{req.title}</p>
                      <ul className="list-disc pl-6 text-gray-700 mt-2 space-y-1">
                        {req.items.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        );

      case 'reviews':
        return (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <h2 className="font-bold text-xl text-gray-800 mb-6">
                {safeProduct.reviews.length} {safeProduct.reviews.length === 1 ? 'Review' : 'Reviews'}
              </h2>
              
              {safeProduct.reviews.length > 0 ? (
                <div className="space-y-6">
                  {safeProduct.reviews.map((r, i) => (
                    <div key={i} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                      <div className="flex items-center gap-2 text-yellow-500">
                        {[...Array(5)].map((_, starIdx) => (
                          <Star 
                            key={starIdx} 
                            size={16} 
                            fill={starIdx < r.rating ? 'currentColor' : 'none'} 
                          />
                        ))}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-sm font-medium text-gray-600">by {r.author}</p>
                        <p className="text-xs text-gray-400">{r.date}</p>
                      </div>
                      <p className="text-gray-700 mt-3">{r.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No reviews yet for this product.</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'comments':
        return (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <h2 className="font-bold text-xl text-gray-800 mb-6">Comments</h2>
              
              {safeProduct.comments.length > 0 ? (
                <div className="space-y-6">
                  {safeProduct.comments.map((c, i) => (
                    <div key={i} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0">
                          <img 
                            src={c.avatar} 
                            alt="avatar" 
                            className="h-10 w-10 rounded-full border border-gray-200" 
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-700">{c.author}</p>
                            <p className="text-xs text-gray-400">{c.date}</p>
                          </div>
                          <p className="text-gray-600 mt-1 text-sm">{c.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No comments yet for this product.</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'support':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <CircleCheckBig className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h2 className="font-bold text-xl text-gray-800">{safeProduct.author} supports this item</h2>
                    <p className="text-blue-600 text-sm mt-1">{safeProduct.support.responseTime}</p>
                    <p className="text-gray-600 mt-3">{safeProduct.support.description}</p>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="font-semibold text-lg text-gray-800 mb-3">Support Includes:</h3>
                  <ul className="space-y-2 text-gray-700">
                    {safeProduct.support.includes.map((s, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="text-green-500 mt-1 mr-2 flex-shrink-0" size={16} />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {safeProduct.support.excludes.length > 0 && (
                  <div className="mt-6">
                    <h3 className="font-semibold text-lg text-gray-800 mb-3">Support Does Not Include:</h3>
                    <ul className="space-y-2 text-gray-500">
                      {safeProduct.support.excludes.map((s, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-gray-400 mr-2">×</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-4">Author Information</h3>
                <div className="flex items-center gap-4">
                  <img 
                    src={safeProduct.authorBadges.banner || 'https://via.placeholder.com/80'} 
                    alt="Author" 
                    className="h-16 w-16 rounded-full border border-gray-200" 
                  />
                  <div>
                    <p className="font-medium text-gray-800">{safeProduct.author}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {safeProduct.authorBadges.badges.map((badge, i) => (
                        <span key={i} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Support for {productData?.productName || 'Product'}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
            <span 
              onClick={() => navigate('/author')} 
              className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center"
            >
              By {productData?.author || 'Author'}
            </span>
            <span className="text-red-600 flex items-center">
              <ShoppingCart className="w-4 h-4 mr-1" />
              {productData?.sales || 0} sales
            </span>
            <span className="text-green-600 flex items-center">
              <CircleCheckBig className="w-4 h-4 mr-1" />
              {productData?.updateStatus || 'Updated'}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto border-b border-gray-200 text-sm font-medium mb-8 scrollbar-hide">
          {['item-details', 'reviews', 'comments', 'support'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`mr-8 pb-3 px-1 border-b-2 transition-colors duration-200 ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600 font-semibold'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">{renderTabContent()}</div>

          {/* Sidebar */}
          {productData && (
            <div className="bg-white rounded-lg shadow-md sticky top-24 h-fit border border-gray-200">
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-4">Regular License</h3>
                <div className="flex items-end gap-2 mb-6">
                  <span className="text-4xl font-bold text-gray-900">${productData.productPrice}</span>
                  <span className="text-sm text-gray-500 mb-1">+ applicable tax</span>
                </div>

                <ul className="space-y-3 text-gray-700 mb-6">
                  {(productData.licenseFeatures || []).map((f, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="text-green-500 mt-0.5 flex-shrink-0" size={16} />
                      <span className="text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-blue-50 p-4 rounded-lg mb-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={supportExtended}
                      onChange={() => setSupportExtended(!supportExtended)}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-800">Extend support to 12 months</span>
                        <span className="font-bold text-blue-600 ml-auto">
                          ${productData.extendedSupportPrice}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 line-through mt-1">
                        ${productData.extendedSupportOriginalPrice}
                      </div>
                    </div>
                  </label>
                </div>

               <Button
               onClick={handleAddToCart}
               disabled={added}
               className={`w-full h-12 text-lg font-medium ${
                 added ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
               }`}
               >
                {added ? "In Your Cart" : "Add to Cart"}
               </Button>

                <p className="text-xs text-gray-500 mt-3 text-center">
                  Price excludes tax & fees. Instant download after purchase.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SupportPage;


// import { useState, useEffect } from 'react';
// import Footer from './Footer';
// import Navbar from './Navbar';
// import { Button } from '../components/ui/button';
// import { CircleCheckBig, ShoppingCart, Star, ChevronRight, Check } from 'lucide-react';
// import { useNavigate, useParams } from 'react-router-dom';
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
// } from "@/components/ui/carousel";
// import axios from 'axios';

// const SupportPage = () => {
//   const [activeTab, setActiveTab] = useState('item-details');
//   const [supportExtended, setSupportExtended] = useState(false);
//   const [added, setAdded] = useState(false);
//   const [productData, setProductData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();
//   const { id } = useParams();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     getProduct();
//   }, []);

//   useEffect(() => {
//     if (productData?.id) {
//       checkIfInCart();
//     }
//   }, [productData]);

//   const getProduct = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await axios.get(`http://localhost:3000/api/product/getproduct/${id}`, {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (response.data.success && response.data.product) {
//         setProductData(response.data.product);
//       } else {
//         setError("Product not found");
//       }
//     } catch (error) {
//       console.error("Error fetching product:", error);
//       setError(error.response?.data?.error || error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const checkIfInCart = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await axios.get("http://localhost:3000/api/cart/user", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const inCart = res.data.cartItems.some(item => item.product_id === productData.id);
//       if (inCart) setAdded(true);
//     } catch (err) {
//       console.error("Error checking cart:", err);
//     }
//   };

//   const handleAddToCart = async () => {
//     const token = localStorage.getItem("token");
//     if ( added) return;

//     setLoading(true);

//     try {
//       const productId = productData?.id;
//       if (!productId) {
//         console.error("Product ID is missing");
//         setLoading(false);
//         return;
//       }

//       const res = await axios.post(
//         "http://localhost:3000/api/cart/add",
//         { product_id: productId, quantity: 1 },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       if (res.data.success) {
//         setAdded(true);
//         alert(res.data.alreadyInCart ? "Already in cart" : "Added to cart");
//         navigate("/cart");
//       } else {
//         console.error("Add to cart failed:", res.data);
//       }
//     } catch (error) {
//       console.error("Add to cart error:", error);
//     }

//     setLoading(false);
//   };

//   const screenshots = (() => {
//     const raw = productData?.platformScreenShots;
//     if (!raw) return [];
//     if (Array.isArray(raw)) return raw;
//     try {
//       const parsed = JSON.parse(raw);
//       if (Array.isArray(parsed)) return parsed;
//     } catch {}
//     return typeof raw === 'string' ? raw.split(',').map(s => s.trim()) : [];
//   })();

//   const safeProduct = {
//     name: productData?.productName || 'Product',
//     description: productData?.productDescription || 'No description available.',
//     images: productData?.productImage ? [productData.productImage] : [],
//     features: productData?.topFeatures?.split(',') || [],
//     requirements: [{
//       title: 'Server Requirements',
//       items: productData?.requirements?.split('\n') || []
//     }],
//     price: productData?.productPrice || 49,
//     reviews: productData?.reviews || [],
//     comments: productData?.comments || [],
//     licenseFeatures: productData?.licenseFeatures || [],
//     support: productData?.support || { includes: [], excludes: [], responseTime: '', description: '' },
//     authorBadges: productData?.authorBadges || { banner: '', badges: [] },
//     author: productData?.author || 'Author',
//     sales: productData?.sales || 0,
//     updateStatus: productData?.updateStatus || 'Recently Updated',
//     extendedSupportPrice: productData?.extendedSupportPrice || '0',
//     extendedSupportOriginalPrice: productData?.extendedSupportOriginalPrice || '0',
//     attributes: productData?.attributes || [],
//   };

//   const renderTabContent = () => {
//     if (loading) {
//       return (
//         <div className="p-10 text-center">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
//           <p className="mt-4 text-sm text-gray-500">Loading...</p>
//         </div>
//       );
//     }

//     if (error) {
//       return (
//         <div className="p-6 bg-white rounded-lg shadow-md">
//           <div className="text-red-600 p-4 bg-red-50 rounded-md border border-red-100">
//             <h3 className="font-bold mb-2">Error Loading Product</h3>
//             <p>{error}</p>
//           </div>
//         </div>
//       );
//     }

//     return (
//       <div className="bg-white rounded-lg shadow-md overflow-hidden">
//         <div className="p-6">
//           <Carousel className="rounded-lg overflow-hidden border border-gray-200">
//             <CarouselContent>
//               {safeProduct.images.map((img, idx) => (
//                 <CarouselItem key={idx}>
//                   <img 
//                     src={`http://localhost:3000/uploads/${img}`} 
//                     alt={`Product ${idx}`} 
//                     className="w-full h-auto object-cover"
//                   />
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//           </Carousel>

//           <div className="flex flex-wrap gap-3 mt-6">
//             <Button onClick={() => navigate(`/livepreview/${id}`)} className="bg-blue-600 hover:bg-blue-700">Live Preview <ChevronRight size={16} /></Button>
//             <Button className="bg-gray-100 text-gray-800 hover:bg-gray-200">Screenshots <ChevronRight size={16} /></Button>
//             <Button className="bg-gray-100 text-gray-800 hover:bg-gray-200">Video Preview <ChevronRight size={16} /></Button>
//           </div>

//           <h2 className="text-2xl font-bold mt-8 text-gray-800">About {safeProduct.name}</h2>
//           <p className="mt-3 text-gray-600 whitespace-pre-line leading-relaxed">
//             {safeProduct.description}
//           </p>

//           {safeProduct.features.length > 0 && (
//             <>
//               <h3 className="mt-8 text-xl font-semibold text-gray-800">Top Features</h3>
//               <ul className="mt-3 space-y-2 text-gray-700">
//                 {safeProduct.features.map((f, i) => (
//                   <li key={i} className="flex items-start">
//                     <Check className="text-green-500 mt-1 mr-2 flex-shrink-0" size={16} />
//                     <span>{f}</span>
//                   </li>
//                 ))}
//               </ul>
//             </>
//           )}
//         </div>
//       </div>
//     );
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20">
//         <div className="mb-6">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             Support for {productData?.productName || 'Product'}
//           </h1>
//           <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
//             <span onClick={() => navigate('/author')} className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center">
//               By {productData?.author || 'Author'}
//             </span>
//             <span className="text-red-600 flex items-center">
//               <ShoppingCart className="w-4 h-4 mr-1" />
//               {productData?.sales || 0} sales
//             </span>
//             <span className="text-green-600 flex items-center">
//               <CircleCheckBig className="w-4 h-4 mr-1" />
//               {productData?.updateStatus || 'Updated'}
//             </span>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           <div className="lg:col-span-2">{renderTabContent()}</div>

//           <div className="bg-white rounded-lg shadow-md sticky top-24 h-fit border border-gray-200">
//             <div className="p-6">
//               <h3 className="font-bold text-lg text-gray-800 mb-4">Regular License</h3>
//               <div className="flex items-end gap-2 mb-6">
//                 <span className="text-4xl font-bold text-gray-900">${productData?.productPrice}</span>
//                 <span className="text-sm text-gray-500 mb-1">+ applicable tax</span>
//               </div>

//               <ul className="space-y-3 text-gray-700 mb-6">
//                 {(productData?.licenseFeatures || []).map((f, i) => (
//                   <li key={i} className="flex items-start gap-3">
//                     <Check className="text-green-500 mt-0.5 flex-shrink-0" size={16} />
//                     <span className="text-sm">{f}</span>
//                   </li>
//                 ))}
//               </ul>

//               <Button
//                 onClick={handleAddToCart}
//                 disabled={added}
//                 className={`w-full h-12 text-lg font-medium ${
//                   added ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
//                 }`}
//               >
//                 {added ? "In Your Cart" : "Add to Cart"}
//               </Button>

//               <p className="text-xs text-gray-500 mt-3 text-center">
//                 Price excludes tax & fees. Instant download after purchase.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default SupportPage;


// import { useState, useEffect } from 'react';
// import Footer from './Footer';
// import Navbar from './Navbar';
// import { Button } from '../components/ui/button';
// import { CircleCheckBig, ShoppingCart, Star, ChevronRight, Check } from 'lucide-react';
// import { useNavigate, useParams } from 'react-router-dom';
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
// } from "@/components/ui/carousel";
// import axios from 'axios';

// const SupportPage = () => {
//   const [activeTab, setActiveTab] = useState('item-details');
//   const [supportExtended, setSupportExtended] = useState(false);
//   const [added, setAdded] = useState(false);
//   const [productData, setProductData] = useState(null);
//   const [loadingProduct, setLoadingProduct] = useState(true);
//   const [loadingCart, setLoadingCart] = useState(false);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();
//   const { id } = useParams();
// console.log(id);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     getProduct();
//   }, []);

//   useEffect(() => {
//     if (productData?.id) {
//       checkIfInCart();
//     }
//   }, [productData]);

//   const getProduct = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       setLoadingProduct(true);
//       const response = await axios.get(`http://localhost:3000/api/product/getproduct/${id}`, {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (response.data.success && response.data.product) {
//         setProductData(response.data.product);
//       } else {
//         setError("Product not found");
//       }
//     } catch (error) {
//       console.error("Error fetching product:", error);
//       setError(error.response?.data?.error || error.message);
//     } finally {
//       setLoadingProduct(false);
//     }
//   };

//   const checkIfInCart = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const res = await axios.get("http://localhost:3000/api/cart/user", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const inCart = res.data.cartItems.some(item => item.product_id === productData.id);
//       if (inCart) setAdded(true);
//     } catch (err) {
//       console.error("Error checking cart:", err);
//     }
//   };

//   const handleAddToCart = async () => {
//     const token = localStorage.getItem("token");
//     if (loadingCart || added) return;

//     setLoadingCart(true);

//     try {
//       const productId = productData?.id;
//       if (!productId) {
//         console.error("Product ID is missing");
//         setLoadingCart(false);
//         return;
//       }

//       const res = await axios.post(
//         "http://localhost:3000/api/cart/add",
//         { product_id: productId, quantity: 1 },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       if (res.data.success) {
//         setAdded(true);
//         alert(res.data.alreadyInCart ? "Already in cart" : "Added to cart");
//          navigate(`/cart/${id}`); 
//       } else {
//         console.error("Add to cart failed:", res.data);
//       }
//     } catch (error) {
//       console.error("Add to cart error:", error);
//     }

//     setLoadingCart(false);
//   };

//   const screenshots = (() => {
//     const raw = productData?.platformScreenShots;
//     if (!raw) return [];
//     if (Array.isArray(raw)) return raw;
//     try {
//       const parsed = JSON.parse(raw);
//       if (Array.isArray(parsed)) return parsed;
//     } catch {}
//     return typeof raw === 'string' ? raw.split(',').map(s => s.trim()) : [];
//   })();

//   const safeProduct = {
//     name: productData?.productName || 'Product',
//     description: productData?.productDescription || 'No description available.',
//     images: productData?.productImage ? [productData.productImage] : [],
//     features: productData?.topFeatures?.split(',') || [],
//     requirements: [{
//       title: 'Server Requirements',
//       items: productData?.requirements?.split('\n') || []
//     }],
//     price: productData?.productPrice || 49,
//     reviews: productData?.reviews || [],
//     comments: productData?.comments || [],
//     licenseFeatures: productData?.licenseFeatures || [],
//     support: productData?.support || { includes: [], excludes: [], responseTime: '', description: '' },
//     authorBadges: productData?.authorBadges || { banner: '', badges: [] },
//     author: productData?.author || 'Author',
//     sales: productData?.sales || 0,
//     updateStatus: productData?.updateStatus || 'Recently Updated',
//     extendedSupportPrice: productData?.extendedSupportPrice || '0',
//     extendedSupportOriginalPrice: productData?.extendedSupportOriginalPrice || '0',
//     attributes: productData?.attributes || [],
//   };

//   const renderTabContent = () => {
//     if (loadingProduct) {
//       return (
//         <div className="p-10 text-center">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
//           <p className="mt-4 text-sm text-gray-500">Loading...</p>
//         </div>
//       );
//     }

//     if (error) {
//       return (
//         <div className="p-6 bg-white rounded-lg shadow-md">
//           <div className="text-red-600 p-4 bg-red-50 rounded-md border border-red-100">
//             <h3 className="font-bold mb-2">Error Loading Product</h3>
//             <p>{error}</p>
//           </div>
//         </div>
//       );
//     }

//     return (
//       <div className="bg-white rounded-lg shadow-md overflow-hidden">
//         <div className="p-6">
//           <Carousel className="rounded-lg overflow-hidden border border-gray-200">
//             <CarouselContent>
//               {safeProduct.images.map((img, idx) => (
//                 <CarouselItem key={idx}>
//                   <img 
//                     src={`http://localhost:3000/uploads/${img}`} 
//                     alt={`Product ${idx}`} 
//                     className="w-full h-auto object-cover"
//                   />
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//           </Carousel>

//           <div className="flex flex-wrap gap-3 mt-6">
//             <Button onClick={() => navigate(`/livepreview/${id}`)} className="bg-blue-600 hover:bg-blue-700">Live Preview <ChevronRight size={16} /></Button>
//             <Button className="bg-gray-100 text-gray-800 hover:bg-gray-200">Screenshots <ChevronRight size={16} /></Button>
//             <Button className="bg-gray-100 text-gray-800 hover:bg-gray-200">Video Preview <ChevronRight size={16} /></Button>
//           </div>

//           <h2 className="text-2xl font-bold mt-8 text-gray-800">About {safeProduct.name}</h2>
//           <p className="mt-3 text-gray-600 whitespace-pre-line leading-relaxed">
//             {safeProduct.description}
//           </p>

//           {safeProduct.features.length > 0 && (
//             <>
//               <h3 className="mt-8 text-xl font-semibold text-gray-800">Top Features</h3>
//               <ul className="mt-3 space-y-2 text-gray-700">
//                 {safeProduct.features.map((f, i) => (
//                   <li key={i} className="flex items-start">
//                     <Check className="text-green-500 mt-1 mr-2 flex-shrink-0" size={16} />
//                     <span>{f}</span>
//                   </li>
//                 ))}
//               </ul>
//             </>
//           )}
//         </div>
//       </div>
//     );
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20">
//         <div className="mb-6">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             Support for {productData?.productName || 'Product'}
//           </h1>
//           <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
//             <span onClick={() => navigate('/author')} className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center">
//               By {productData?.author || 'Author'}
//             </span>
//             <span className="text-red-600 flex items-center">
//               <ShoppingCart className="w-4 h-4 mr-1" />
//               {productData?.sales || 0} sales
//             </span>
//             <span className="text-green-600 flex items-center">
//               <CircleCheckBig className="w-4 h-4 mr-1" />
//               {productData?.updateStatus || 'Updated'}
//             </span>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           <div className="lg:col-span-2">{renderTabContent()}</div>

//           <div className="bg-white rounded-lg shadow-md sticky top-24 h-fit border border-gray-200">
//             <div className="p-6">
//               <h3 className="font-bold text-lg text-gray-800 mb-4">Regular License</h3>
//               <div className="flex items-end gap-2 mb-6">
//                 <span className="text-4xl font-bold text-gray-900">${productData?.productPrice}</span>
//                 <span className="text-sm text-gray-500 mb-1">+ applicable tax</span>
//               </div>

//               <ul className="space-y-3 text-gray-700 mb-6">
//                 {(productData?.licenseFeatures || []).map((f, i) => (
//                   <li key={i} className="flex items-start gap-3">
//                     <Check className="text-green-500 mt-0.5 flex-shrink-0" size={16} />
//                     <span className="text-sm">{f}</span>
//                   </li>
//                 ))}
//               </ul>

//               <Button
//                 onClick={handleAddToCart}
//                 disabled={added || loadingCart}
//                 className={`w-full h-12 text-lg font-medium ${
//                   added || loadingCart
//                     ? "bg-gray-400 cursor-not-allowed"
//                     : "bg-blue-600 hover:bg-blue-700"
//                 }`}
//               >
//                 {added ? "In Your Cart" : loadingCart ? "Adding..." : "Add to Cart"}
//               </Button>

//               <p className="text-xs text-gray-500 mt-3 text-center">
//                 Price excludes tax & fees. Instant download after purchase.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default SupportPage;
