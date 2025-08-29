import React, { useState, useEffect } from 'react';
import { 
  CircleUser, Wallet, History, List, MessageCircleMore, 
  UserRoundCog, BadgePercent, ChartSpline, MonitorPlay, 
  LayoutDashboard, HelpCircle, Settings, LogOut 
} from "lucide-react";
import { useNavigate, useParams } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../components/ui/dropdown-menu';
import { Progress } from "../components/ui/progress"
import axios from "axios";
import { toast } from "sonner"
import swal from 'sweetalert'
import ApplyCoupon from './ApplyCoupon';
import DomainAuctionSection from '../Seller/DomainAuctionSection';
import AdsPage from '../Seller/AdsPage';
import { ChevronDown, ChevronUp } from "lucide-react"; 
import Campaign from './Campaign'
import Keywords from './Keywords';



const SellerProfile = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [products, setproducts] = useState([])
  const [adsExpanded, setAdsExpanded] = useState(false); 
  const { userId } = useParams();
  const [selectedFile, setSelectedFile] = useState(null)
  const [transactions, setTransactions] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    profilePhoto: "",
    businessName: "",
    password: "",
    created_at:""
  });
  const [orders, setOrders] = useState([]);
  const [productCount, setProductCount] = useState(null);
const [recentProducts, setRecentProducts] = useState([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);


const sellerId = userId ;
console.log();


   //productcount for dashboard 
   useEffect(() => {
    const fetchProductCount = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/product/product-count");
        if (res.data.success) {
          setProductCount(res.data.totalProducts);
        }
           
      } catch (err) {
        console.error("Failed to fetch product count", err);
      }
    };

    fetchProductCount();
  }, []);
   // recent products for dashboard
   useEffect(() => {
    const fetchRecentProducts = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/product/getAll');
        if (res.data.success) {
          // Get only the latest 3
          setRecentProducts(res.data.products.slice(0, 3));
        }
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };

    fetchRecentProducts();
  }, []);



  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  
   useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://localhost:3000/api/seller/profile/${userId}`)
      .then((res) => {
        setFormData(res.data);
       
        
      })
      .catch((err) => {
        console.error("Error fetching seller profile:", err);
      });
  }, [userId]);   // Added userId to dependency array

 //For updating Profile
 ///updateProfile
const updateProfile = (e) => {
  const { id, value } = e.target;
  setFormData((prev) => ({ ...prev, [id]: value }));
};


  const demoTransactions = [
    { id: 1, date: '2023-05-15', amount: '$599', customer: 'Alex Johnson', status: 'Completed' },
    { id: 2, date: '2023-05-10', amount: '$299', customer: 'Sarah Williams', status: 'Completed' },
    { id: 3, date: '2023-05-05', amount: '$899', customer: 'Michael Brown', status: 'Pending' }
  ];

  const demoMessages = [
    { id: 1, sender: 'Admin', preview: 'When will my website be ready?', time: '2 hours ago', unread: true, avatar: 'AJ' },
    { id: 2, sender: 'Buyer1', preview: 'Thanks for the quick delivery!', time: '1 day ago', unread: false, avatar: 'SW' },
    { id: 3, sender: 'Buyer2', preview: 'Need some changes to the dashboard', time: '3 days ago', unread: false, avatar: 'MB' }
  ];

  const demoSubscriptions = [
    { id: 1, plan: 'Premium', price: '$1/month', status: 'Active', renewal: '2023-06-15', features: ['Unlimited products', 'Advanced analytics', 'Priority support'] },
    { id: 2, plan: 'Storage', price: '$8/year', status: 'Active', renewal: '2023-06-10',features: ['Unlimited products', 'Advanced analytics', 'Priority support'] }
  ];


// Analytics data
  const salesData = [
    { name: 'E-commerce', value: 35 },
    { name: 'Portfolio', value: 25 },
    { name: 'Dashboard', value: 20 },
    { name: 'Other', value: 20 }
  ];

  const monthlySales = [
    { month: 'Jan', sales: 4000 },
    { month: 'Feb', sales: 3000 },
    { month: 'Mar', sales: 5000 },
    { month: 'Apr', sales: 2780 },
    { month: 'May', sales: 1890 },
    { month: 'Jun', sales: 2390 }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
//  console.log(formData);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        profilePhoto: URL.createObjectURL(file)
      }));
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const formPayload = new FormData();
    formPayload.append("name", formData.name);
    formPayload.append("email", formData.email);
    formPayload.append("password", formData.password);
    if (selectedFile) {
      formPayload.append("profilePhoto", selectedFile);
    }

    const token = localStorage.getItem("token");

    const response = await axios.put(
  `http://localhost:3000/api/updateProfile/${userId}`, // userId must be passed in URL
  formPayload,
  {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  }
);


    if (response.data.success) {
      alert("Profile updated successfully");
     
    }
  } catch (error) {
    console.error("Error updating profile:", error);
    alert("Update failed: " + error.response?.data?.error || error.message);
  }
};


  //logout 
   const handleLogout =()=>{
    // localStorage.removeItem("token");
    localStorage.clear();
    window.location.replace('/')
    navigate('/' , { replace: true })
  }

//get all Product
// const getProduct = async () => {
//   try {
//     const token = localStorage.getItem("token");

//     const response = await axios.get(`http://localhost:3000/api/product/getproduct/${userId}`, {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     if (response.data.success) {
//       console.log("Products fetched successfully", response.data.products);
//       // Do something with response.data.products
//        setproducts(response.data.products)
//     }
//   } catch (error) {
//     console.error("Error fetching products:", error);
//     alert("Failed to fetch products: " + (error.response?.data?.error || error.message));
//   }
// };

// const getProduct = async () => {
//   try {
//     const token = localStorage.getItem("token");

//     const response = await axios.get(`http://localhost:3000/api/product/getproduct/${userId}`, {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     if (response.data.success) {
//       console.log("Products fetched successfully", response.data.products);
//       setproducts(response.data.products);
//     }
//   } catch (error) {
//     console.error("Error fetching products:", error);
//     alert("Failed to fetch products: " + (error.response?.data?.error || error.message));
//   }
// };

const getProduct = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`http://localhost:3000/api/product/getsellerproduct/${userId}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.data.success) {
      console.log("Products fetched successfully", response.data.products);
      setproducts(response.data.products);
    }
  } catch (error) {
    console.error("Error fetching products:", error);
    alert("Failed to fetch products: " + (error.response?.data?.error || error.message));
  }
};


useEffect(() => {
  getProduct();
}, []);

//Delete Product
// const deleteProduct = async (id) => {
//   try {
//     const token = localStorage.getItem("token");

//     const response = await axios.delete(`http://localhost:3000/api/product/deleteProduct/${id}`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     if (response.data.success) {
//       alert("Product deleted successfully");
//       // Optionally re-fetch product list:
//       getProduct(); // or setProducts again
//     }
//   } catch (error) {
//     console.error("Error deleting product:", error);
//     alert("Failed to delete product: " + (error.response?.data?.error || error.message));
//   }
// };

const deleteProduct = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.delete(`http://localhost:3000/api/product/deleteProduct/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.data.success) {
      alert("Product deleted successfully");
      toast.success("Product deleted successfully");

      getProduct(); // Refresh your list
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    alert("Failed to delete product: " + (error.response?.data?.error || error.message));
  }
};

//order history
useEffect(() => {
  const fetchOrderHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:3000/api/product/getOrderHistory", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setOrders(response.data.orders);
      }
    } catch (error) {
      console.error("Error fetching order history:", error);
    }
  };

  fetchOrderHistory();
}, []);

//recent transactions 

useEffect(() => {
  const fetchWithdrawals = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/getWithdrawHistory/${userId}`);
      if (res.data.success) {
        setTransactions(res.data.withdrawals);
      }
      console.log(res);
      
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
    }
  };

  fetchWithdrawals();
}, [userId]);


 const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Total Revenue</p>
                    <p className="text-2xl font-bold mt-1">$5,450.00</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Wallet className="text-green-600" size={20} />
                  </div>
                </div>
                <p className="text-sm text-green-600 mt-2">+12.5% from last month</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Domain Revenue</p>
                    <p className="text-2xl font-bold mt-1">$5,40.00</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Wallet className="text-green-600" size={20} />
                  </div>
                </div>
                <p className="text-sm text-green-600 mt-2">+12.5% from last month</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Product Revenue</p>
                    <p className="text-2xl font-bold mt-1">$5,000.00</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Wallet className="text-green-600" size={20} />
                  </div>
                </div>
                <p className="text-sm text-green-600 mt-2">+12.5% from last month</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Products</p>
                    <p className="text-2xl font-bold mt-1">  {productCount}</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <List className="text-blue-600" size={20} />
                  </div>
                </div>
                <p className="text-sm text-blue-600 mt-2">+2 new this month</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Customers</p>
                    <p className="text-2xl font-bold mt-1">128</p>
                  </div>
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <CircleUser className="text-purple-600" size={20} />
                  </div>
                </div>
                <p className="text-sm text-purple-600 mt-2">+8.5% from last month</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p onClick={() => setActiveTab('messages')} className="text-sm font-medium text-gray-500">Messages</p>
                    <p  className="text-2xl font-bold mt-1">3</p>
                  </div>
                  <div className="bg-yellow-100 p-3 rounded-lg">
                    <MessageCircleMore onClick={() => setActiveTab('messages')} className="text-yellow-600" size={20} />
                  </div>
                </div>
                <p onClick={() => setActiveTab('messages')} className="text-sm text-yellow-600 mt-2">3 unread messages</p>
              </div>
            </div>
            
            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Monthly Sales</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlySales}>
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="sales" fill="#8884d8" name="Sales ($)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Product Sales Distribution</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={salesData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        {salesData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            
            {/* Recent Products */}
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">Recent Products</h3>
        <Button variant="outline" onClick={() => setActiveTab('products')}>View All</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recentProducts.map(product => (
          <div key={product.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all">
            <div className="h-40 bg-gray-50 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
              <img
                src={`http://localhost:3000/uploads/${product.productImage}`}
                alt={product.productName}
                className="object-contain h-full"
              />
            </div>
            <h3 className="font-bold text-lg text-gray-800 mb-2">{product.productName}</h3>
            <div className="flex justify-between items-center">
              <p className="text-gray-700 font-medium">${product.productPrice}</p>
              <span className="text-xs bg-blue-100 text-blue-600 px-2.5 py-1 rounded-full">
                {/* Optional: Add dynamic sales if available */}
                New
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
          </div>
        );

      case 'profile':
        return (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex flex-col md:flex-row items-center mb-8 gap-6">
            <Avatar className="w-20 h-20">
  {formData.profilePhoto ? (
    <AvatarImage src={`http://localhost:3000/${formData.profilePhoto}`} />
  ) : (
    <AvatarFallback className="bg-blue-100 text-blue-600 text-3xl font-medium">
      {formData.name?.split(' ').map(n => n[0]).join('')}
    </AvatarFallback>
  )}
</Avatar>


              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-gray-800">{formData.name}</h2>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
                  <span className="bg-blue-100 text-blue-600 text-xs font-medium px-2.5 py-0.5 rounded-full">Premium Seller</span>
                  <span className="text-gray-500 text-sm">{formData.created_at}</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Email</h3>
                  <p className="text-lg font-medium text-gray-800">{formData.email}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Business Name</h3>
                  <p className="text-lg font-medium text-gray-800">{formData.businessName}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Earnings</h3>
                  <p className="text-lg font-medium text-gray-800">$5,450.00</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Customer Rating</h3>
                  <div className="flex items-center">
                    <span className="text-yellow-400 mr-1">★★★★★</span>
                    <span className="text-gray-600 text-sm">4.9 (128 reviews)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'update':
        return (
          <div className="w-full max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Account Settings</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <Input 
                  id="name" 
                  value={formData.name}
                  onChange={updateProfile}
                  className="w-full"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <Input 
                  id="email" 
                  type="email"
                  value={formData.email}
                  onChange={updateProfile}
                  className="w-full"
                />
              </div>
              
              {/* <div>
                <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">
                  Business Name
                </label>
                <Input 
                  id="businessName" 
                  value={formData.businessName}
                  onChange={handleChange}
                  className="w-full"
                />
              </div> */}
              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  New Password
                </label>
                <Input 
                  id="password" 
                  type="password"
                  value={formData.password}
                  onChange={updateProfile}
                  placeholder="Enter your new password" 
                  className="w-full"
                />
              </div>
              
              <div>
                <label htmlFor="profilePhoto" className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Photo
                </label>
                <div className="flex items-center gap-4">
                  <Avatar className="w-20 h-20">
                    {formData.profilePhoto ? (
                      <AvatarImage src={`http://localhost:3000/${formData.profilePhoto}`} />
                    ) : (
                      <AvatarFallback className="bg-blue-100 text-blue-600 text-3xl font-medium">
                        {formData.name?.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <Input 
                    id="profilePhoto" 
                    type="file"
                    onChange={handleFileChange}
                    className="w-full"
                    accept="image/*"
                  />
                </div>
              </div>
              
              <div className="flex justify-end gap-4 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setActiveTab('profile')}
                  className="px-6"
                >
                  Cancel
                </Button>
                <Button type="submit" className="px-6">
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        );

      case 'advertisement':
        return (
            <AdsPage />
            
        );
           
      case 'wallet':
        return (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Wallet</h2>
                <p className="text-gray-500">Manage your earnings and withdrawals</p>
               <Progress 
             value={33} 
              className="h-2 w-full bg-gray-200 [&>div]:bg-blue-600"
               />
              </div>
              
              <div className="flex gap-3 w-full md:w-auto">
                <Button variant="outline" className="flex-1 md:flex-none bg-stone-600 text-white hover:scale-105 cursor-pointer">History</Button>
                <Button onClick={()=>navigate(`/withdrawals/${userId}`)} className="flex-1 md:flex-none bg-emerald-700 text-white hover:scale-105 cursor-pointer">Withdraw</Button>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl mb-8">
              <p className="text-sm mb-1">Available Balance</p>
              <p className="text-4xl font-bold mb-2">$1,250.00</p>
              <p className="text-blue-100 text-sm">Last withdrawal: May 15, 2023</p>
            </div>
            
            <h3 className="font-medium text-lg text-gray-800 mb-4">Recent Transactions</h3>
            <div className="space-y-4">
              {/* {demoTransactions.map(transaction => (
                <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {transaction.status === 'Completed' ? '✓' : '⌛'}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{transaction.customer}</p>
                      <p className="text-sm text-gray-500">{transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-800">{transaction.amount}</p>
                    <p className={`text-sm ${
                      transaction.status === 'Completed' ? 'text-green-600' : 'text-yellow-600'
                    }`}>
                      {transaction.status}
                    </p>
                  </div>
                </div>
              ))} */}
              {transactions.map(transaction => (
  <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
        transaction.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
      }`}>
        {transaction.status === 'Completed' ? '✓' : '⌛'}
      </div>
      <div>
        <p className="font-medium text-gray-800">{transaction.method} - {transaction.destination}</p>
        <p className="text-sm text-gray-500">{new Date(transaction.created_at).toLocaleDateString()}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-medium text-gray-800">
  ${Number(transaction.amount).toFixed(2)}
</p>

      <p className={`text-sm ${
        transaction.status === 'Completed' ? 'text-green-600' : 'text-yellow-600'
      }`}>
        {transaction.status}
      </p>
    </div>
  </div>
))}

            </div>
          </div>
        );
   
      case 'history':
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Order History</h2>
          <p className="text-gray-500">View and manage your past orders</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">#{order.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                  {new Date(order.orderDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <img
                      src={`http://localhost:3000/${order.productImage}`}
                      alt={order.productName}
                      className="w-8 h-8 rounded object-cover"
                    />
                    <span>{order.productName}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">₹{order.amount}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    Completed
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
          
//      case 'products':
//         return (
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-800">Your Products</h2>
//                 <p className="text-gray-500">Manage your product listings</p>
//               </div>
//               <Button onClick={() => navigate('/uploadproduct')}>
//                 + Add New Product
//               </Button>
//             </div>
            
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
//               {products?.map(product => (
//   <div key={product.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all">
//     <div className="h-35 bg-gray-50 rounded-lg mb-4 flex items-center justify-center">
//       <img
//         src={`http://localhost:3000/uploads/${product.productImage}`}
//         alt={product.productName}
//         className="h-24 object-contain"
//       />

//     </div>
//     <h3 className="font-bold text-lg text-gray-800 mb-2">{product.productName}</h3>

//     <div className="flex justify-between items-center mb-4">
//       <p className="text-gray-700 font-medium">₹{product.productPrice}</p>
//       <span className="text-xs bg-blue-100 text-blue-600 px-2.5 py-1 rounded-full">
//         {product.productRating || 0}★
//       </span>
//     </div>
//     <div className="flex gap-2">
//       <Button variant="outline" size="sm" onClick={()=>navigate(`/livepreview2/${product.id}`)} className="flex-1">View</Button>
//       <Button
//         variant="outline"
//         onClick={() => deleteProduct(product.id)} 
//         size="sm"
//         className="flex-1"
//       >
//         Delete
//       </Button>
//       <Button
//         variant="outline"
//         onClick={() => updateProduct(product.id)} 
//         size="sm"
//         className="flex-1"
//       >
//         Update
//       </Button>
//     </div>
//   </div>
// ))}

//             </div>
//           </div>
//         )
case 'products':
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Your Products</h2>
          <p className="text-gray-500">Manage your product listings</p>
        </div>
        <Button onClick={() => navigate('/uploadproduct')}>
          + Add New Product
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6">
        {products?.length === 0 ? (
          <div className="col-span-full text-center text-gray-500">
            You have no products listed yet.
          </div>
        ) : (
          products.map(product => (
            <div
              key={product.id}
              className="border border-gray-200 w-fit rounded-xl p-5 hover:shadow-md transition-all flex flex-col h-full"
            >
              <div className="h-28 bg-gray-50 rounded-lg mb-4 flex items-center justify-center">
                <img
                  src={`http://localhost:3000/uploads/${product.productImage}`}
                  alt={product.productName}
                  className="max-h-24 object-contain"
                />
              </div>

              <h3 className="font-bold text-lg text-gray-800 mb-2">
                {product.productName}
              </h3>

              <div className="flex justify-between items-center mb-4">
                <p className="text-gray-700 font-medium">₹{product.productPrice}</p>
                <span className="text-xs bg-blue-100 text-blue-600 px-2.5 py-1 rounded-full">
                  {product.productRating || 0}★
                </span>
              </div>

              <div className="flex gap-2 mt-auto">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/livepreview2/${product.id}`)}
                  className="flex-1"
                >
                  View
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteProduct(product.id)}
                  className="flex-1 text-red-800"
                >
                  Delete
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => updateProduct(product.id)}
                  className="flex-1"
                >
                  Update
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
       
      case 'messages':
        return (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Messages</h2>
                <p className="text-gray-500">Communicate with your customers</p>
              </div>
              <Button variant="outline">Mark all as read</Button>
            </div>
            
            <div className="space-y-3">
              {demoMessages.map(message => (
                <div 
                  key={message.id} 
                  className={`flex items-center p-4 rounded-xl cursor-pointer transition-all border ${
                    message.unread 
                      ? 'bg-blue-50 border-blue-200 hover:bg-blue-100' 
                      : 'border-gray-100 hover:bg-gray-50'
                  }`}
                  onClick={() => navigate(`/messages/${userId}`)}
                >
                  <Avatar className="mr-4 w-10 h-10">
                    <AvatarFallback className="text-sm">{message.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-medium text-gray-800 truncate">{message.sender}</h3>
                      <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                        {message.time}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm truncate">{message.preview}</p>
                  </div>
                  {message.unread && (
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 ml-2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
        
      case 'subscription':
        return (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Your Subscriptions</h2>
                <p className="text-gray-500">Manage your active plans and billing</p>
              </div>
              <Button>Upgrade Plan</Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {demoSubscriptions.map(sub => (
                <div key={sub.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{sub.plan}</h3>
                    <span className={`px-3 py-1 text-sm rounded-full ${
                      sub.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {sub.status}
                    </span>
                  </div>
                  <p className="text-2xl font-bold mb-4">{sub.price}</p>
                  <ul className="space-y-2 mb-6">
                    {sub.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>Renews on {sub.renewal}</span>
                    <Button variant="outline" size="sm">Manage</Button>
                  </div>
                </div>
              ))}
            </div>
            
            <h3 className="font-medium text-lg text-gray-800 mb-4">Billing History</h3>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {demoTransactions.map((transaction, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">{transaction.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{transaction.customer} - {transaction.status}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-900">{transaction.amount}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          transaction.status === 'Completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
        
      
       case 'domain-auction':
              return (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <DomainAuctionSection />
                </div>
              );
            
    
     case "apply-coupon":
    return <ApplyCoupon />;
    
    case"campaign":
    return <Campaign />;

     case"keywords":
    return <Keywords  sellerId={sellerId} />;
    
      default:
        return (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-200">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Seller Dashboard</h1>
            <p className="text-gray-600 max-w-md mx-auto">Select an option from the sidebar to view and manage your seller account</p>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`${windowWidth < 768 ? 'w-full' : 'w-64'} bg-white p-6 border-r border-gray-200`}>
        <div className="mb-8">
          <h1 onClick={() => navigate('/')} className="text-xl font-bold text-blue-600 flex items-center gap-2 cursor-pointer">
            Codder
          </h1>
          <p className="text-sm text-gray-500 mt-1">Seller Dashboard</p>
        </div>
        
        {/* <nav className="space-y-1">
          {[
            { tab: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { tab: 'profile', icon: CircleUser, label: 'Profile' },
            { tab: 'update', icon: UserRoundCog, label: 'Update Profile' },
            { tab: 'wallet', icon: Wallet, label: 'Wallet' },
            { tab: 'history', icon: History, label: 'History' },
            { tab: 'products', icon: List, label: 'Products' },
            { tab: 'messages', icon: MessageCircleMore, label: 'Messages', badge: 3 },
            { tab: 'subscription', icon: BadgePercent, label: 'Subscription' },
            { tab: 'domain-auction', icon: ChartSpline, label: 'Domain Auction' },
            { tab: 'advertisement', icon: MonitorPlay, label: 'Ads' },
            { tab: 'apply-coupon', icon: MonitorPlay, label: 'Apply Coupon' }
          ].map((item) => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`flex items-center w-full p-3 cursor-pointer rounded-lg transition-colors ${
                activeTab === item.tab 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <item.icon size={18} className="mr-3" />
              <span className="text-sm">{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav> */}
        <nav className="space-y-1">
  {[
    { tab: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { tab: 'profile', icon: CircleUser, label: 'Profile' },
    { tab: 'update', icon: UserRoundCog, label: 'Update Profile' },
    { tab: 'wallet', icon: Wallet, label: 'Wallet' },
    { tab: 'history', icon: History, label: 'History' },
    { tab: 'products', icon: List, label: 'Products' },
    { tab: 'messages', icon: MessageCircleMore, label: 'Messages', badge: 3 },
    { tab: 'subscription', icon: BadgePercent, label: 'Subscription' },
    { tab: 'domain-auction', icon: ChartSpline, label: 'Domain Auction' },
    { tab: 'advertisement', icon: MonitorPlay, label: 'Ads', expandable: true },
    { tab: 'apply-coupon', icon: MonitorPlay, label: 'Apply Coupon' } ,
    {tab: 'campaign' ,icon:  MonitorPlay ,label:'campaign'},
    {tab: 'keywords' ,icon:  MonitorPlay ,label:'keywords'},

  ].map((item) => (
    <div key={item.tab}>
      <button
        onClick={() => {
          if (item.tab === 'advertisement') {
            setAdsExpanded((prev) => !prev);
            setActiveTab(item.tab);
          } else {
            setActiveTab(item.tab);
            setAdsExpanded(false); // Close ads submenu when other tabs clicked
          }
        }}
        className={`flex items-center w-full p-3 cursor-pointer rounded-lg transition-colors ${
          activeTab === item.tab
            ? 'bg-blue-50 text-blue-600'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <item.icon size={18} className="mr-3" />
        <span className="text-sm">{item.label}</span>
        {item.tab === 'advertisement' && (
          <span className="ml-auto">
            {adsExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </span>
        )}
        {item.badge && (
          <span className="ml-auto bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
            {item.badge}
          </span>
        )}
      </button>

      {/* Sub-menu for Ads */}
      {item.tab === 'advertisement' && adsExpanded && (
        <div className="ml-8 mt-1 space-y-1">
          <button
            onClick={() => setActiveTab('campaign')}
            className={`w-full text-left text-sm px-3 py-2 rounded-md ${
              activeTab === 'campaign'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Campaign
          </button>
          <button
            onClick={() => setActiveTab('keywords')}
            className={`w-full text-left text-sm px-3 py-2 rounded-md ${
              activeTab === 'keyword'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Keyword
          </button>
        </div>
      )}
    </div>
  ))}
</nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            {activeTab === 'dashboard' ? 'Dashboard' : 
             activeTab === 'profile' ? 'Profile' :
             activeTab === 'settings' ? 'Account Settings' :
             activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace('-', ' ')}
          </h1>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Settings size={16} />
                  <span>Settings</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-40">
                <DropdownMenuItem onClick={() => setActiveTab('settings')}>
                  <UserRoundCog className="mr-2 h-4 w-4" />
                  <span>Account</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => alert('Help center')}>
                  <HelpCircle className="mr-2 h-4 w-4" />
                  <span>Help</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4"  />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        
        {renderContent()}
      </main>
    </div>
  );
};

export default SellerProfile;
