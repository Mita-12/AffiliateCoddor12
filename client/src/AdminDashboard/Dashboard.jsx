import React, { useState, useEffect , useMemo } from 'react';
import {
  CircleUser, Wallet, History, List, MessageCircleMore,
  UserRoundCog, BadgePercent, ChartSpline, MonitorPlay,
  LayoutDashboard, HelpCircle, Settings,Settings2 , LogOut, Handshake, Users, Gavel ,Tag
} from "lucide-react";
import { Download,Search,MoreHorizontal,Eye,Edit,Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue
} from "@/components/ui/select";
import { Label } from '../components/ui/label';
import { replace, useNavigate, useParams } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger ,DropdownMenuSeparator  } from '../components/ui/dropdown-menu';
import { Progress } from "../components/ui/progress"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import axios from "axios";
import ChatPage from '../Seller/Chatpage'
import { toast } from "sonner"
import swal from 'sweetalert'
import SettingsDashboard from './Setting';
import Ad from './Ad'; 
import Blog from './BlogContent';
import { FcNext } from "react-icons/fc";


const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const navigate = useNavigate();
 const[products,setProducts] = useState([])
 const[buyers,setBuyers] = useState([])
   const[sellers,setSellers] = useState([])

// const [formData, setFormData] = useState({
  //   name: "",
  //   email: "",
  //   profilePhoto: "",
  //   businessName: "",
  //   password: "",
  //   created_at: ""
  // });
  
  const [currentPage, setCurrentPage] = useState(1);
const pageSize = 3;


  const { userId } = useParams();
  const adminId = userId;

  // useEffect(() => {
  //   if (!userId) return;

  //   axios
  //     .get(`http://localhost:3000/api/admin/info/${adminId}`)
  //     .then((res) => {
  //       setFormData(res.data);
  //     })
  //     .catch((err) => {
  //       console.error("Error fetching seller profile:", err);
  //     });
  // }, [adminId]);


  // for buyers
  useEffect(() =>{
    const fetchBuyersData = async()=>{
    try{
    const res =await axios.get('http://localhost:3000/api/users/buyers');
    console.log(res);
    
    if(res.data.success){
      setBuyers(res.data.buyers)
    }
  }
  
  catch(err){
    console.error("Failed to load buyers data", err);
    
  }
}
fetchBuyersData();
},[]);
  
// for seller data
  useEffect(() =>{
    const fetchSellersData = async()=>{
    try{
    const res = await axios.get('http://localhost:3000/api/users/sellers');
    if(res.data.success){
      setSellers(res.data.sellers)
    }
  }
  
  catch(err){
    console.error("Failed to load Sellers data", err);
    
  }
}
fetchSellersData();
},[]);

 const allUsers = [...buyers, ...sellers];


 // products
   useEffect(() => {
    const fetchRecentProducts = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/product/getAll');
        if (res.data.success) {
          
          setProducts(res.data.products);
        }
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };

    fetchRecentProducts();
  }, []);
 
  const totalPages = Math.ceil(products.length / pageSize);
  console.log(products.length);

  const paginatedProducts = products.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );


  // Sample data for charts
  const pieData = [
    { name: 'Active', value: 400 },
    { name: 'Inactive', value: 300 },
  ];
 
  const barData = [
    { name: 'Jan', users: 4000, revenue: 2400 },
    { name: 'Feb', users: 3000, revenue: 1398 },
    { name: 'Mar', users: 2000, revenue: 9800 },
    { name: 'Apr', users: 2780, revenue: 3908 },
    { name: 'May', users: 1890, revenue: 4800 },
    { name: 'Jun', users: 2390, revenue: 3800 },
  ];
 
  const COLORS = ['#4f46e5', '#10b981'];
 
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
   
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
 
  const handleLogout = () => {
    swal({
      title: "Are you sure?",
      text: "You will be logged out of your account",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willLogout) => {
      if (willLogout) {
        localStorage.clear();
        toast.success("Logged out successfully");
        navigate('/login',{ replace: true });
      }
    });
  };
const allTabs = [
        { tab: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { tab: 'support', icon: CircleUser, label: 'Support' },
        { tab: 'affiliate', icon: Handshake, label: 'Affiliate' },
        { tab: 'wallet', icon: Wallet, label: 'Wallet' },
        { tab: 'history', icon: History, label: 'History' },
        { tab: 'user', icon: Users, label: 'User' },
        { tab: 'products', icon: List, label: 'Products' },
        { tab: 'deal', icon: BadgePercent, label: 'Deal' },
        { tab: 'messages', icon: MessageCircleMore, label: 'Messages', badge: 1 },
        { tab: 'domain-auction', icon: Gavel, label: 'Domain Auction' },
        { tab: 'advertisement', icon: MonitorPlay, label: 'Ads' },
        { tab: 'coupon-approval', icon: Tag, label: 'Coupon Approval' },
         { tab: 'settings', icon: Settings2, label: 'Settings' },
          { tab: 'Blog', icon: Settings2, label: 'Blog' }
      ]

  
  const role = localStorage.getItem('role') || 'admin';
  const visibleTabs = role === "affiliate"
    ? allTabs.filter((tab) => tab.tab === "affiliate")
    : allTabs;
  


  const renderContent = () => {
  if (role === 'affiliate') {
    if (activeTab !== 'affiliate') {
      return ;
    }
  }

    switch (activeTab) {
      case 'dashboard':
        return <DashboardContent />;
      case 'support':
        return <SupportContent />;
      case 'affiliate':
        return <AffiliateContent />;
      case 'wallet':
        return <WalletContent />;
      case 'history':
        return <HistoryContent />;
      case 'user':
        return <UserContent />;
      case 'products':
        return <ProductsContent />;
      case 'deal':
        return <DealContent />;
      case 'messages':
        return <MessagesContent />;
      case 'domain-auction':
        return <DomainAuctionContent />;
      case 'advertisement':
        return <AdvertisementContent />;
        case 'coupon-approval':
          return <CouponApprovalContent />;
           case 'settings':
          return <SettingsDashboard />;
          case 'Blog':
          return <Blog />;
      default:
        return <DashboardContent />;
    }
  };


  // Content Components
  const DashboardContent = () => (
    <div className="space-y-6"> 
   {/* <div className="flex flex-col md:flex-row items-center justify-between mb-6">
      <Button>ALL USERS</Button>
      <Button>BUYERS</Button>
      <Button>SELLERS</Button>
      <Button>AFFILIATE</Button>
    </div> */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card onClick={()=> setActiveTab('user')} className="transition-all hover:shadow-lg hover:border-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Users</CardTitle>
            <Users className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">{sellers.length + buyers.length} </div>
            <p className="text-xs text-gray-500">+12% from last month</p>
          </CardContent>
        </Card>
        
        <Card className="transition-all hover:shadow-lg hover:border-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Authors</CardTitle>
            <Users className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">{sellers.length}</div>
            <p className="text-xs text-gray-500">+12% from last month</p>
          </CardContent>
        </Card>
                   <Card className="transition-all hover:shadow-lg hover:border-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Affiliate Users</CardTitle>
            <Users className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">0</div>
            <p className="text-xs text-gray-500">+12% from last month</p>
          </CardContent>
        </Card>

        <Card className="transition-all hover:shadow-lg hover:border-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Affiliate Profit</CardTitle>
            <Users className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800"> $0.00  </div>
            <p className="text-xs text-gray-500">+12% from last month</p>
          </CardContent>
        </Card>

        <Card className="transition-all hover:shadow-lg hover:border-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600"> Total Sell Product</CardTitle>
            <Users className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800"> 0 </div>
            <p className="text-xs text-gray-500">+12% from last month</p>
          </CardContent>
        </Card>
            
        <Card className="transition-all hover:shadow-lg hover:border-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
            <Wallet className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">$0.00</div>
            <p className="text-xs text-gray-500">+19% from last month</p>
          </CardContent>
        </Card>

           <Card className="transition-all hover:shadow-lg hover:border-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Domain Auction Revenue</CardTitle>
            <Wallet className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">$0.00</div>
            <p className="text-xs text-gray-500">+19% from last month</p>
          </CardContent>
        </Card>
       
        <Card className="transition-all hover:shadow-lg hover:border-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Affiliate Revenue</CardTitle>
            <Wallet className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">$0.00</div>
            <p className="text-xs text-gray-500">+19% from last month</p>
          </CardContent>
        </Card>
          
        <Card className="transition-all hover:shadow-lg hover:border-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Product Revenue</CardTitle>
            <Wallet className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">$0.00</div>
            <p className="text-xs text-gray-500">+19% from last month</p>
          </CardContent>
        </Card>

        <Card onClick={()=> setActiveTab('products')}  className="transition-all hover:shadow-lg hover:border-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Products</CardTitle>
            <List className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">{products.length}</div>
            <p className="text-xs text-gray-500">+5% from last month</p>
          </CardContent>
        </Card>
      </div>
     
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="transition-all hover:shadow-lg">
          <CardHeader>
            <CardTitle className="text-gray-800">Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <XAxis dataKey="name" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#ffffff',
                      borderColor: '#e5e7eb',
                      borderRadius: '0.5rem',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="revenue" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
       
        <Card className="transition-all hover:shadow-lg">
          <CardHeader>
            <CardTitle className="text-gray-800">User Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#ffffff',
                      borderColor: '#e5e7eb',
                      borderRadius: '0.5rem',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
     
      <Card className="transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Recent Transactions</CardTitle>
          <CardDescription>Last 10 transactions from your store</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-gray-600">ID</TableHead>
                <TableHead className="text-gray-600">Customer</TableHead>
                <TableHead className="text-gray-600">Date</TableHead>
                <TableHead className="text-gray-600">Amount</TableHead>
                <TableHead className="text-gray-600">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <TableRow key={i} className="hover:bg-gray-50 transition-colors">
                  <TableCell className="font-medium">#00{i}</TableCell>
                  <TableCell>Customer {i}</TableCell>
                  <TableCell>2023-06-{10 + i}</TableCell>
                  <TableCell>${(i * 99).toFixed(2)}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      i % 3 === 0 ? 'bg-green-100 text-green-800' :
                      i % 3 === 1 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {i % 3 === 0 ? 'Completed' : i % 3 === 1 ? 'Pending' : 'Failed'}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
 
  

//   const ProfileContent = () => (
//     <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 transition-all hover:shadow-md">
//       <div className="flex flex-col md:flex-row items-center mb-8 gap-6">
//         {/* <Avatar className="w-20 h-20 border-2 border-indigo-100">
//           {formData.profilePhoto ? (
//             <AvatarImage src={`http://localhost:3000/${formData.profilePhoto}`} />
//           ) : (
//             <AvatarFallback className="bg-indigo-100 text-indigo-600 text-3xl font-medium">
//               {formData.name?.split(' ').map(n => n[0]).join('')}
//             </AvatarFallback>
//           )}
//         </Avatar> */}
//  <img  className='h-20 w-20' src={" https://thumbs.dreamstime.com/b/admin-user-icon-account-has-virtually-unlimited-access-to-all-programs-isolated-background-vector-illustration-322126763.jpg"} />
//         <div className="text-center md:text-left">
//           {/* <h2 className="text-2xl font-bold text-gray-800">{formData.name}</h2> */}
//           <h2 className="text-2xl font-bold text-gray-800">Admin </h2>
//           <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
//             <span className="bg-indigo-100 text-indigo-600 text-xs font-medium px-2.5 py-0.5 rounded-full">Admin</span>
//             <span className="text-gray-500 text-sm">Joined {formData.created_at}</span>
//           </div>
//         </div>
//       </div>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="space-y-4">
//           <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 transition-all hover:border-indigo-200 hover:shadow-sm">
//             <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Email</h3>
//             {/* <p className="text-lg font-medium text-gray-800">{formData.email}</p> */}
//             <p className="text-lg font-medium text-gray-800">admin@gmail.com</p>
//           </div>
//           <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 transition-all hover:border-indigo-200 hover:shadow-sm">
//             <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Business Name</h3>
//             <p className="text-lg font-medium text-gray-800">Codor No-1 Source_Code MarketPlace</p>
//           </div>
//         </div>
//         <div className="space-y-4">
//           <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 transition-all hover:border-indigo-200 hover:shadow-sm">
//             <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Earnings</h3>
//             <p className="text-lg font-medium text-gray-800">$5,450.00</p>
//           </div>
//           <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 transition-all hover:border-indigo-200 hover:shadow-sm">
//             <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Customer Rating</h3>
//             <div className="flex items-center">
//               <span className="text-yellow-400 mr-1">★★★★★</span>
//               <span className="text-gray-600 text-sm">4.9 (128 reviews)</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
 
// const SupportContent = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phoneNumber: "",
//     permission: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handlePermissionChange = (value) => {
//     setFormData((prev) => ({
//       ...prev,
//       permission: value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:3000/api/admin/create-member", formData);
//       if (res.data.success) {
//         alert("Member created successfully!");
//         setFormData({
//           name: "",
//           email: "",
//           phoneNumber: "",
//           permission: "",
//           password: ""
//         });
//       } else {
//         alert("Failed to create member.");
//       }
//     } catch (error) {
//       console.error("Error creating member:", error);
//       alert("Something went wrong.");
//     }
//   };

//   return (
//     <div className="space-y-6 px-4 py-6">
//       <Card className="transition-all hover:shadow-lg">
//         <CardHeader>
//           <CardTitle className="text-gray-800">Create New Member</CardTitle>
//           <CardDescription>Fill in the details below to create a new team member.</CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <Label htmlFor="name">Name</Label>
//               <Input
//                 id="name"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="Enter name"
//                 required
//               />
//             </div>

//             <div>
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Enter email"
//                 required
//               />
//             </div>

//             <div>
//               <Label htmlFor="phoneNumber">Phone Number</Label>
//               <Input
//                 id="phoneNumber"
//                 name="phoneNumber"
//                 value={formData.phoneNumber}
//                 onChange={handleChange}
//                 placeholder="Enter phone number"
//                 required
//               />
//             </div>

//             <div className='bg-white'> 
//               <Label htmlFor="permission">Permission Access</Label>
//               <Select value={formData.permission} onValueChange={handlePermissionChange}>
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select permission" />
//                 </SelectTrigger>
//                 <SelectContent className='bg-white'>
//                   <SelectItem value="support Staff">Support Staff</SelectItem>
//                   <SelectItem value="sub-admin">Sub-admin</SelectItem>
//                   <SelectItem value="affiliate-admin">Affiliate-admin</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             <div>
//               <Label htmlFor="password">Password</Label>
//               <Input
//                 type="password"
//                 id="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="Enter password"
//                 required
//               />
//             </div>

//             <Button type="submit" className="w-full">
//               Create Member
//             </Button>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

const SupportContent = () => {
  const [members, setMembers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    permission: "",
    password: "",
  });

  // Fetch all members
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/admin/members");
        setMembers(res.data.members || []);
      } catch (err) {
        console.error("Failed to fetch members", err);
      }
    };
    fetchMembers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePermissionChange = (value) => {
    setFormData((prev) => ({ ...prev, permission: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      const res = await axios.post("http://localhost:3000/api/admin/create-member", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.data.success) {
        alert("✅ Member created successfully!");
        setMembers((prev) => [...prev, formData]);
        setFormData({
          name: "",
          email: "",
          phoneNumber: "",
          permission: "",
          password: "",
        });
        setShowForm(false);
      } else {
        alert("❌ " + (res.data.message || "Failed to create member."));
      }
    } catch (error) {
      console.error("Error creating member:", error);
      alert("❌ Server error.");
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {/* Members list */}
      <div>
        <Card className="h-full">
          <CardHeader>
            <CardTitle>All Members</CardTitle>
            <CardDescription>View all team members and their roles.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {members.length === 0 ? (
              <p>No members yet.</p>
            ) : (
              members.map((member, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between border-b pb-2 text-sm"
                >
                  <div>
                    <p className="font-medium text-gray-900">{member.name}</p>
                    <p className="text-gray-500">{member.email}</p>
                  </div>
                  <div>
                    <span className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-800">
                      {member.permission}
                    </span>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Create member section */}
      <div>
        {!showForm ? (
          <Card className="flex items-center justify-center h-full p-6">
            <Button onClick={() => setShowForm(true)}>+ Create New Member</Button>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Create Member</CardTitle>
              <CardDescription>Fill the form below to add a new member.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Email"
                  />
                </div>
                <div>
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <Input
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    required
                    placeholder="Phone number"
                  />
                </div>
                <div>
                  <Label htmlFor="permission">Permission</Label>
                  <Select value={formData.permission} onValueChange={handlePermissionChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent className="bg-white">
                      <SelectItem value="affiliate">Affiliate </SelectItem>
                      <SelectItem value="account">Account</SelectItem>
                      {/* <SelectItem value="affiliate-admin">Domain Auction</SelectItem> */}
                      <SelectItem value="advertisement-admin">Advertisement</SelectItem>
                      <SelectItem value="user-verification">User Verification</SelectItem>
                       {/* <SelectItem value="product">Product</SelectItem> */}
                       <SelectItem value="tech-support">Tech Support</SelectItem>                    
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Set password"
                  />
                </div>
                <div className="flex justify-between gap-4">
                  <Button type="submit" className="w-full">
                    Save Member
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
                      


const AffiliateContent = () => {
  const [referralData, setReferralData] = useState({
    totalReferrals: 0,
    totalClicks: 0,
    totalJoined: 0,
    earnings: 0,
    referralRevenue: 0,
    domainSells: 0
  });
  const [referralHistory, setReferralHistory] = useState([]);
  const [loading, setLoading] = useState({
    stats: true,
    history: true
  });
  const [error, setError] = useState({
    stats: null,
    history: null
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    itemsPerPage: 6,
    totalItems: 0
  });

  useEffect(() => {
    const fetchReferralStats = async () => {
      try {
        setLoading(prev => ({ ...prev, stats: true }));
        const res = await axios.get('http://localhost:3000/api/refer/stats');
        
        if (res.data.success) {
          setReferralData({
            totalReferrals: res.data.totalReferrals || 0,
            totalClicks: res.data.totalClicks || 0,
            totalJoined: res.data.totalJoined || 0,
            earnings: res.data.totalEarnings || 0,
            referralRevenue: res.data.referralRevenue || 0,
            domainSells: res.data.domainSells || 0
          });
          setError(prev => ({ ...prev, stats: null }));
        }
      } catch (error) {
        console.error('Error fetching referral stats:', error);
        setError(prev => ({ ...prev, stats: error.message }));
      } finally {
        setLoading(prev => ({ ...prev, stats: false }));
      }
    };

    const fetchReferralHistory = async () => {
      try {
        setLoading(prev => ({ ...prev, history: true }));
        const res = await axios.get('http://localhost:3000/api/refer/history');
        
        if (res.data.success) {
          setReferralHistory(res.data.referrals || []);
          setPagination(prev => ({
            ...prev,
            totalItems: res.data.referrals?.length || 0
          }));
          setError(prev => ({ ...prev, history: null }));
        }
      } catch (error) {
        console.error('Error fetching referral history:', error);
        setError(prev => ({ ...prev, history: error.message }));
      } finally {
        setLoading(prev => ({ ...prev, history: false }));
      }
    };

    fetchReferralStats();
    fetchReferralHistory();
  }, []);

  // Calculate pagination
  const indexOfLastItem = pagination.currentPage * pagination.itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - pagination.itemsPerPage;
  const currentItems = referralHistory.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(pagination.totalItems / pagination.itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setPagination(prev => ({ ...prev, currentPage: pageNumber }));
    }
  };

  if (loading.stats || loading.history) {
    return <div className="flex justify-center items-center h-64">Loading...</div>;
  }

  if (error.stats || error.history) {
    return (
      <div className="space-y-4 p-4 bg-red-50 rounded-lg border border-red-100">
        <h3 className="font-medium text-red-800">Error loading data</h3>
        {error.stats && <p className="text-red-600">Stats: {error.stats}</p>}
        {error.history && <p className="text-red-600">History: {error.history}</p>}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Affiliate Program</CardTitle>
          <CardDescription>Total affiliate users and their activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="space-y-2 p-4 bg-indigo-50 rounded-lg border border-indigo-100 transition-all hover:shadow-sm">
              <h3 className="text-sm font-medium text-indigo-600">Total Affiliate Users</h3>
              <p className="text-2xl font-bold text-gray-800">{referralData.totalReferrals}</p>
            </div>
            <div className="space-y-2 p-4 bg-indigo-50 rounded-lg border border-indigo-100 transition-all hover:shadow-sm">
              <h3 className="text-sm font-medium text-indigo-600">Total Clicks</h3>
              <p className="text-2xl font-bold text-gray-800">{referralData.totalClicks}</p>
            </div>
            <div className="space-y-2 p-4 bg-indigo-50 rounded-lg border border-indigo-100 transition-all hover:shadow-sm">
              <h3 className="text-sm font-medium text-indigo-600">Successful Referrals</h3>
              <p className="text-2xl font-bold text-gray-800">{referralData.totalJoined}</p>
            </div>
            <div className="space-y-2 p-4 bg-green-50 rounded-lg border border-green-100 transition-all hover:shadow-sm">
              <h3 className="text-sm font-medium text-green-600">Total Earnings</h3>
              <p className="text-2xl font-bold text-gray-800">${referralData.earnings.toFixed(2)}</p>
            </div>
            <div className="space-y-2 p-4 bg-green-50 rounded-lg border border-green-100 transition-all hover:shadow-sm">
              <h3 className="text-sm font-medium text-green-600">Total Referral Revenue</h3>
              <p className="text-2xl font-bold text-gray-800">${referralData.referralRevenue.toFixed(2)}</p>
            </div>
            <div className="space-y-2 p-4 bg-green-50 rounded-lg border border-green-100 transition-all hover:shadow-sm">
              <h3 className="text-sm font-medium text-green-600">Total Domain Sells</h3>
              <p className="text-2xl font-bold text-gray-800">${referralData.domainSells.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
            <h3 className="font-medium text-gray-800">How it works</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Users share their unique referral link with friends and followers</li>
              <li>They earn commission on every purchase made through their link</li>
              <li>Commission is credited to their wallet after verification</li>
            </ul>
          </div>
        </CardContent>
      </Card>
      
      <Card className="transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Referral History</CardTitle>
          <CardDescription>All referral activities across users</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-gray-600">Referral ID</TableHead>
                <TableHead className="text-gray-600">Date</TableHead>
                <TableHead className="text-gray-600">User</TableHead>
                <TableHead className="text-gray-600">Referral Code</TableHead>
                <TableHead className="text-gray-600">Status</TableHead>
                <TableHead className="text-gray-600">Commission</TableHead>
                     <TableHead className="text-gray-600">Profile</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentItems.length > 0 ? (
                currentItems.map((referral, i) => (
                  <TableRow key={i} className="hover:bg-gray-50 transition-colors">
                    <TableCell>{referral.id}</TableCell>
                    <TableCell>
                      {new Date(referral.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </TableCell>
                   
                    <TableCell>{referral.name || referral.email || 'N/A'}</TableCell>
                    <TableCell>{referral.referal_code}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        referral.status === 'completed' || referral.status === 'paid' ? 
                          'bg-green-100 text-green-800' :
                        referral.status === 'pending' ? 
                          'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                      }`}>
                        {referral.status}
                      </span>
                    </TableCell>
                    <TableCell>${referral.commission || '0.00'}</TableCell>
<TableCell>
  <Link 
    to={`/affiliate/profile/${referral.user_id}`} 
    className="text-indigo-600 hover:text-indigo-800 hover:underline"
  >
    View Profile
  </Link>
</TableCell>
 </TableRow>
     ))
    ) : (
    <TableRow>
   <TableCell colSpan={6} className="text-center py-4 text-gray-500">
     No referral history found
      </TableCell>
       </TableRow>
    

       )}
              
            </TableBody>
          </Table>

          {/* Pagination controls */}
          {referralHistory.length > pagination.itemsPerPage && (
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() => paginate(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
                className={`px-4 py-2 rounded-md ${pagination.currentPage === 1 ? 
                  'bg-gray-100 text-gray-400 cursor-not-allowed' : 
                  'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}
              >
                Previous
              </button>
              <div className="text-sm text-gray-600">
                Page {pagination.currentPage} of {totalPages}
              </div>
              <button
                onClick={() => paginate(pagination.currentPage + 1)}
                disabled={pagination.currentPage === totalPages}
                className={`px-4 py-2 rounded-md ${pagination.currentPage === totalPages ? 
                  'bg-gray-100 text-gray-400 cursor-not-allowed' : 
                  'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}
              >
                Next
              </button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

  const WalletContent = () => (
    <div className="space-y-6">
      <Card className="transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Wallet Balance</CardTitle>
          <CardDescription>Your current balance and transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="space-y-2 p-4 bg-indigo-50 rounded-lg border border-indigo-100 transition-all hover:shadow-sm">
              <h3 className="text-sm font-medium text-indigo-600">Total Balance</h3>
              <p className="text-3xl font-bold text-gray-800">$2,450.00</p>
            </div>
           
            <div className="space-y-2 p-4 bg-purple-50 rounded-lg border border-purple-100 transition-all hover:shadow-sm">
              <h3 className="text-sm font-medium text-purple-600">Affiliate Balance</h3>
              <p className="text-3xl font-bold text-gray-800">$500.00</p>
            </div>

            <div className="space-y-2 p-4 bg-blue-50 rounded-lg border border-blue-100 transition-all hover:shadow-sm">
              <h3 className="text-sm font-medium text-blue-600">Product Balance</h3>
              <p className="text-3xl font-bold text-gray-800">$500.00</p>
            </div>
           
            <div className="space-y-2 p-4 bg-green-50 rounded-lg border border-green-100 transition-all hover:shadow-sm">
              <h3 className="text-sm font-medium text-green-600">Total Earned</h3>
              <p className="text-3xl font-bold text-gray-800">$8,750.00</p>
            </div>
          </div>
         
          <div className="flex gap-4">
            <Button className="bg-indigo-600 hover:bg-indigo-700">Withdraw Funds</Button>
            <Button variant="outline" className="border-indigo-300 text-indigo-600 hover:bg-indigo-50">
              Transaction History
            </Button>
          </div>
        </CardContent>
      </Card>
     
      <Card className="transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Recent Transactions</CardTitle>
          <CardDescription>Your last 10 wallet transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-gray-600">Date</TableHead>
                <TableHead className="text-gray-600">Description</TableHead>
                <TableHead className="text-gray-600">Amount</TableHead>
                <TableHead className="text-gray-600">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <TableRow key={i} className="hover:bg-gray-50 transition-colors">
                  <TableCell>2023-06-{10 + i}</TableCell>
                  <TableCell>
                    {i % 3 === 0 ? 'Product Sale' :
                     i % 3 === 1 ? 'Affiliate Commission' : 'Withdrawal'}
                  </TableCell>
                  <TableCell className={i % 3 === 2 ? 'text-red-500' : 'text-green-500'}>
                    {i % 3 === 2 ? '-' : '+'}${(i * 50).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      i % 3 === 0 ? 'bg-green-100 text-green-800' :
                      i % 3 === 1 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {i % 3 === 0 ? 'Completed' : i % 3 === 1 ? 'Pending' : 'Processing'}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
 
  // const HistoryContent = () => (
  //   <Card className="transition-all hover:shadow-lg">
  //     <CardHeader>
  //       <CardTitle className="text-gray-800">Order History</CardTitle>
  //       <CardDescription>All your recent orders</CardDescription>
  //     </CardHeader>
  //     <CardContent>
  //       <Table>
  //         <TableHeader>
  //           <TableRow className="hover:bg-transparent">
  //             <TableHead className="text-gray-600">Order ID</TableHead>
  //             <TableHead className="text-gray-600">Date</TableHead>
  //             <TableHead className="text-gray-600">Items</TableHead>
  //             <TableHead className="text-gray-600">Total</TableHead>
  //             <TableHead className="text-gray-600">Status</TableHead>
  //             <TableHead className="text-gray-600">Action</TableHead>
  //           </TableRow>
  //         </TableHeader>
  //         <TableBody>
  //           {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
  //             <TableRow key={i} className="hover:bg-gray-50 transition-colors">
  //               <TableCell>#ORD-00{i}</TableCell>
  //               <TableCell>2023-06-{10 + i}</TableCell>
  //               <TableCell>{i} Item{i > 1 ? 's' : ''}</TableCell>
  //               <TableCell>${(i * 99).toFixed(2)}</TableCell>
  //               <TableCell>
  //                 <span className={`px-2 py-1 rounded-full text-xs ${
  //                   i % 4 === 0 ? 'bg-green-100 text-green-800' :
  //                   i % 4 === 1 ? 'bg-yellow-100 text-yellow-800' :
  //                   i % 4 === 2 ? 'bg-blue-100 text-blue-800' :
  //                   'bg-red-100 text-red-800'
  //                 }`}>
  //                   {i % 4 === 0 ? 'Delivered' :
  //                    i % 4 === 1 ? 'Processing' :
  //                    i % 4 === 2 ? 'Shipped' : 'Cancelled'}
  //                 </span>
  //               </TableCell>
  //               <TableCell>
  //                 <Button variant="outline" size="sm" className="border-indigo-300 text-indigo-600 hover:bg-indigo-50">
  //                   Details
  //                 </Button>
  //               </TableCell>
  //             </TableRow>
  //           ))}
  //         </TableBody>
  //       </Table>
  //     </CardContent>
  //     <CardFooter className="flex justify-between">
  //       <p className="text-sm text-gray-500">Showing 1 to 8 of 24 orders</p>
  //       <div className="flex gap-2">
  //         <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
  //           Previous
  //         </Button>
  //         <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
  //           Next
  //         </Button>
  //       </div>
  //     </CardFooter>
  //   </Card>
  // );
 
  // const UserContent = () => {
  //   // Separate buyers and sellers
  //   const buyers = allUsers.filter(user => user.role === 'buyer');
  //   const sellers = allUsers.filter(user => user.role === 'seller');

  //   return (
  //     <div className="space-y-6">
  //       <Card className="transition-all hover:shadow-lg">
  //         <CardHeader>
  //           <CardTitle className="text-gray-800">Users</CardTitle>
  //           <CardDescription>Manage all registered users</CardDescription>
  //         </CardHeader>
  //         <CardContent>
  //           <div className="flex items-center justify-between mb-4">
  //             <div className="flex items-center gap-2">
  //               <Input placeholder="Search users..." className="max-w-xs" />
  //               <Button variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-50">
  //                 Filter
  //               </Button>
  //             </div>
             
  //           </div>
  //           {/* Buyers Section */}
  //           <div className="mb-8">
  //             <h3 className="text-lg font-semibold mb-4 text-gray-800">Buyers ({buyers.length})</h3>
  //             <Table>
  //               <TableHeader>
  //                 <TableRow className="hover:bg-transparent">
  //                   <TableHead className="text-gray-600">ID</TableHead>
  //                   <TableHead className="text-gray-600">User</TableHead>
  //                   <TableHead className="text-gray-600">Email</TableHead>
  //                   <TableHead className="text-gray-600">Status</TableHead>
  //                   <TableHead className="text-gray-600">Joined</TableHead>
  //                   <TableHead className="text-gray-600">Actions</TableHead>
  //                 </TableRow>
  //               </TableHeader>
  //               <TableBody>
  //                 {buyers.map((user) => (
  //                   <TableRow key={user.id} className="hover:bg-gray-50 transition-colors">
  //                     <TableCell>#{user.id}</TableCell>
  //                     <TableCell>
  //                       <div className="flex items-center gap-2">
  //                         {/* <Avatar className="h-8 w-8">
  //                           <AvatarImage src={user.avatar} />
  //                           <AvatarFallback>U{user.id - 1000}</AvatarFallback>
  //                         </Avatar> */}
  //                         <span>{user.name}</span>
  //                       </div>
  //                     </TableCell>
  //                     <TableCell>{user.email}</TableCell>
  //                     <TableCell>
  //                       <span className={`px-2 py-1 rounded-full text-xs ${
  //                         user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
  //                       }`}>
  //                         {user.status}
  //                       </span>
  //                     </TableCell>
  //                     <TableCell>{user.created_at}</TableCell>
  //                     <TableCell>
  //                       <DropdownMenu>
  //                         <DropdownMenuTrigger asChild>
  //                           <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100">
  //                             Actions
  //                           </Button>
  //                         </DropdownMenuTrigger>
  //                         <DropdownMenuContent className="w-40 border border-gray-200 shadow-lg">
  //                           <DropdownMenuItem className="hover:bg-gray-100 cursor-pointer">
  //                             Edit
  //                           </DropdownMenuItem>
  //                           <DropdownMenuItem className="hover:bg-gray-100 cursor-pointer">
  //                             View
  //                           </DropdownMenuItem>
  //                           <DropdownMenuItem className="text-red-600 hover:bg-red-50 cursor-pointer">
  //                             Delete
  //                           </DropdownMenuItem>
  //                         </DropdownMenuContent>
  //                       </DropdownMenu>
  //                     </TableCell>
  //                   </TableRow>
  //                 ))}
  //               </TableBody>
  //             </Table>
  //           </div>

  //           {/* Sellers Section */}
  //           <div>
  //             <h3 className="text-lg font-semibold mb-4 text-gray-800">Sellers ({sellers.length})</h3>
  //             <Table>
  //               <TableHeader>
  //                 <TableRow className="hover:bg-transparent">
  //                   <TableHead className="text-gray-600">ID</TableHead>
  //                   <TableHead className="text-gray-600">User</TableHead>
  //                   <TableHead className="text-gray-600">Email</TableHead>
  //                   <TableHead className="text-gray-600">Status</TableHead>
  //                   <TableHead className="text-gray-600">Joined</TableHead>
  //                   <TableHead className="text-gray-600">Actions</TableHead>
  //                 </TableRow>
  //               </TableHeader>
  //               <TableBody>
  //                 {sellers.map((user) => (
  //                   <TableRow key={user.id} className="hover:bg-gray-50 transition-colors">
  //                     <TableCell>#{user.id}</TableCell>
  //                     <TableCell>
  //                       <div className="flex items-center gap-2">
  //                         {/* <Avatar className="h-8 w-8">
  //                           <AvatarImage src={user.avatar} />
  //                           <AvatarFallback>U{user.id - 1000}</AvatarFallback>
  //                         </Avatar> */}
  //                         <span>{user.name}</span>
  //                       </div>
  //                     </TableCell>
  //                     <TableCell>{user.email}</TableCell>
  //                     <TableCell>
  //                       <span className={`px-2 py-1 rounded-full text-xs ${
  //                         user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
  //                       }`}>
  //                         {user.status}
  //                       </span>
  //                     </TableCell>
  //                     <TableCell>{user.created_at}</TableCell>
  //                     <TableCell>
  //                       <DropdownMenu>
  //                         <DropdownMenuTrigger asChild>
  //                           <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100">
  //                             Actions
  //                           </Button>
  //                         </DropdownMenuTrigger>
  //                         <DropdownMenuContent className="w-40 border border-gray-200 shadow-lg">
  //                           <DropdownMenuItem className="hover:bg-gray-100 cursor-pointer">
  //                             Edit
  //                           </DropdownMenuItem>
  //                           <DropdownMenuItem className="hover:bg-gray-100 cursor-pointer">
  //                             View
  //                           </DropdownMenuItem>
  //                           <DropdownMenuItem className="text-red-600 hover:bg-red-50 cursor-pointer">
  //                             Delete
  //                           </DropdownMenuItem>
  //                         </DropdownMenuContent>
  //                       </DropdownMenu>
  //                     </TableCell>
  //                   </TableRow>
  //                 ))}
  //               </TableBody>
  //             </Table>
  //           </div>
  //         </CardContent>
  //         <CardFooter className="flex justify-between">
  //           <p className="text-sm text-gray-500">Showing {allUsers.length} users total</p>
  //           <div className="flex gap-2">
  //             <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
  //               Previous
  //             </Button>
  //             <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
  //               Next
  //             </Button>
  //           </div>
  //         </CardFooter>
  //       </Card>
  //     </div>
  //   );
  // };
 
const HistoryContent = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/order/all-orders`);
        setOrders(res.data.orders || []);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <Card className="transition-all hover:shadow-lg">
      <CardHeader>
        <CardTitle className="text-gray-800">Order History</CardTitle>
        <CardDescription>All recent orders</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : orders.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-gray-600">Order ID</TableHead>
                <TableHead className="text-gray-600">Date</TableHead>
                <TableHead className="text-gray-600">Items</TableHead>
                <TableHead className="text-gray-600">Total</TableHead>
                <TableHead className="text-gray-600">Status</TableHead>
                 <TableHead className="text-gray-600">item NAME</TableHead>
                <TableHead className="text-gray-600">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.orderId} className="hover:bg-gray-50 transition-colors">
                  <TableCell>#ORD-{order.orderId}</TableCell>
                  <TableCell>{new Date(order.orderDate).toLocaleDateString()}</TableCell>
                  <TableCell>{order.items.length} item{order.items.length > 1 ? 's' : ''}</TableCell>                
                  <TableCell>${order.totalAmount.toFixed(2)}</TableCell>                 
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      order.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {order.status}
                    </span>
                  </TableCell>
                   <TableCell>{order.productName}</TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-indigo-300 text-indigo-600 hover:bg-indigo-50"
                    >
                      Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="text-gray-500">No orders found.</p>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <p className="text-sm text-gray-500">
          Showing {orders.length} order{orders.length !== 1 ? 's' : ''}
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
            Previous
          </Button>
          <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
            Next
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};


const UserContent = () => {
  const [filterType, setFilterType] = useState("all");
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const roles = [
    { label: "Users", value: "all" },
    { label: "Buyers", value: "buyer" },
    { label: "Sellers", value: "seller" },
    { label: "Support Members", value: "support-member" },
  ];

  useEffect(() => {
    // Later replace with API call like: axios.get('/api/users')
    setUsers(allUsers);
  }, []);

  const filteredUsers = users.filter((user) => {
    const matchesFilter = filterType === "all" || user.role === filterType;
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getTitle = () => {
    const roleLabel = roles.find((r) => r.value === filterType)?.label || "Users";
    return `${roleLabel} (${filteredUsers.length})`;
  };
   
  const ViewProfile = (user) => {
  if (!user || !user.role || !user.id) return;

  switch (user.role) {
    case "seller":
      navigate(`/sellerProfile/${user.id}`);
      break;
    case "buyer":
      navigate(`/buyerProfile/${user.id}`);
      break;
    case "support-member":
      navigate(`/supportDashboard/${user.id}`);
      break;
    default:
      navigate(`/userDashboard/${user.id}`);
  }
};

  return (
    <div className="space-y-6 px-4 py-6 bg-gray-50 min-h-screen">
      <Card className="border border-gray-200 shadow-sm">
        <CardHeader className="bg-white border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <CardTitle className="text-gray-800 text-2xl font-bold">User Management</CardTitle>
              <CardDescription className="text-gray-500">
                Manage and filter all registered users
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2 ">
              {roles.map((role) => (
                <Button
                  key={role.value}
                  variant={filterType === role.value ? "default" : "outline"}
                  onClick={() => setFilterType(role.value)}
                  className={`transition-colors duration-200 ${
                    filterType === role.value
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "hover:bg-gray-100 border-gray-300"
                  }`}
                >
                  {role.label}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent className="bg-white p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <Input 
              placeholder="Search users by name or email..." 
              className="max-w-xs border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button variant="outline" className="border-gray-300 hover:bg-gray-50">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>

          <h3 className="text-lg font-semibold mb-4 text-gray-800 border-b pb-2">
            {getTitle()}
          </h3>

          <div className="rounded-lg border border-gray-200 overflow-hidden">
            <Table className="min-w-full">
              <TableHeader className="bg-gray-50">
                <TableRow className="hover:bg-gray-50">
                  <TableHead className="font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </TableHead>
                  <TableHead className="font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </TableHead>
                  <TableHead className="font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </TableHead>
                  <TableHead className="font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </TableHead>
                  <TableHead className="font-medium text-gray-500 uppercase tracking-wider">
                    Joined
                  </TableHead>
                  <TableHead className="font-medium text-gray-500 uppercase tracking-wider text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-gray-200">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <TableRow key={user.id} className="hover:bg-gray-50">
                      <TableCell className="text-gray-600 font-medium">#{user.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-indigo-600 font-medium">
                              {user.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="text-gray-800 font-medium">{user.name}</p>
                            <p className="text-gray-500 text-sm">@{user.username}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-600">{user.email}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            user.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {user.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {new Date(user.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="hover:bg-gray-100">
                              {/* <MoreHorizontal className="w-4 h-4" /> */}
                            </Button>
                          </DropdownMenuTrigger>
                       <Button onClick={() => ViewProfile(user)} className="bg-[#087096] text-white">View Profile</Button>

                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                      <div className="flex flex-col items-center justify-center">
                        <Search className="w-10 h-10 text-gray-300 mb-2" />
                        <p>No users found matching your criteria</p>
                        <Button 
                          variant="link" 
                          className="text-indigo-600 mt-2"
                          onClick={() => {
                            setFilterType("all");
                            setSearchQuery("");
                          }}
                        >
                          Reset filters
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>

        <CardFooter className="bg-white border-t border-gray-200 flex justify-between items-center py-4">
          <div className="text-sm text-gray-500">
            Showing <span className="font-medium">{filteredUsers.length}</span>{" "}
            {filterType === "all" ? "users" : filterType}s
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-gray-300">
              Previous
            </Button>
            <Button variant="outline" size="sm" className="border-gray-300">
              Next
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

// const ProductsContent = () => {
//   const navigate = useNavigate();

//   const [products, setProducts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const pageSize = 6;

//   useEffect(() => {
//     const fetchRecentProducts = async () => {
//       try {
//         const res = await axios.get("http://localhost:3000/api/product/getAll");
//         if (res.data.success) {
//           setProducts(res.data.products);
//         }
//       } catch (err) {
//         console.error("Failed to load products", err);
//       }
//     };

//     fetchRecentProducts();
//   }, []);

//   const filteredProducts = (products || []).filter((product) =>
//     product.productName?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const categories = [...new Set(filteredProducts.map((p) => p.productCategory))];

//   const totalPages = Math.ceil(filteredProducts.length / pageSize);
//   const paginatedProducts = filteredProducts.slice(
//     (currentPage - 1) * pageSize,
//     currentPage * pageSize
//   );

//   const groupedProducts = categories.map((category) => ({
//     category,
//     items: paginatedProducts.filter((p) => p.productCategory === category),
//   }));

//   return (
//     <div className="space-y-6">
//       <Card className="transition-all hover:shadow-lg">
//         <CardHeader>
//           <CardTitle className="text-gray-800">Products</CardTitle>
//           <CardDescription>Manage your product listings</CardDescription>
//         </CardHeader>

//         <CardContent>
//           <div className="flex items-center justify-between mb-4">
//             <div className="flex items-center gap-2">
//               <Input
//                 placeholder="Search products..."
//                 value={searchTerm}
//                 onChange={(e) => {
//                   setSearchTerm(e.target.value);
//                   setCurrentPage(1);
//                 }}
//                 className="max-w-xs"
//               />
//               <Button
//                 variant="outline"
//                 className="border-gray-300 text-gray-600 hover:bg-gray-50"
//               >
//                 Filter
//               </Button>
//             </div>
//           </div>

//           {/* ACCORDION BY CATEGORY */}
//           <Accordion type="multiple" className="w-full">
//             {groupedProducts.map(({ category, items }) => (
//               <AccordionItem value={category} key={category}>
//                 <AccordionTrigger className="text-left text-gray-800 font-medium capitalize">
//                   {category} ({items.length})
//                 </AccordionTrigger>
//                 <AccordionContent>
//                   {items.length > 0 ? (
//                     <ul className="divide-y divide-gray-200">
//                       {items.map((product) => (
//                         <li key={product.id} className="py-4 flex gap-4 items-center">
//                           <div className="w-20 h-20 rounded border overflow-hidden">
//                             <img
//                               src={
//                                 product.productImage
//                                   ? `http://localhost:3000/uploads/${product.productImage}`
//                                   : "/placeholder-product.jpg"
//                               }
//                               alt={product.productName}
//                               className="object-cover w-full h-full"
//                             />
//                           </div>
//                           <div className="flex-1">
//                             <h3 className="font-medium text-gray-800">
//                               {product.productName}
//                             </h3>
//                             <p className="text-sm text-gray-500">
//                               {product.productCategory}
//                             </p>
//                             <p className="text-sm text-gray-700 mt-1 font-semibold">
//                               ${parseFloat(product.productPrice).toFixed(2)}
//                             </p>
//                           </div>
//                           <Button
//                             onClick={() => navigate(`/livepreview2/${product.id}`)}
//                             variant="outline"
//                             size="sm"
//                             className="border-gray-300 text-gray-600 hover:bg-gray-50"
//                           >
//                             View
//                           </Button>
//                         </li>
//                       ))}
//                     </ul>
//                   ) : (
//                     <p className="text-sm text-gray-500 px-2">
//                       No products found in this category.
//                     </p>
//                   )}
//                 </AccordionContent>
//               </AccordionItem>
//             ))}
//           </Accordion>
//         </CardContent>

//         {/* FOOTER WITH PAGINATION */}
//         <CardFooter className="flex justify-between">
//           <p className="text-sm text-gray-500">
//             Showing{" "}
//             {filteredProducts.length === 0
//               ? 0
//               : (currentPage - 1) * pageSize + 1}{" "}
//             to{" "}
//             {Math.min(currentPage * pageSize, filteredProducts.length)} of{" "}
//             {filteredProducts.length} products
//           </p>
//           <div className="flex gap-2">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//               disabled={currentPage === 1}
//               className="border-gray-300 text-gray-600 hover:bg-gray-50"
//             >
//               Previous
//             </Button>
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() =>
//                 setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//               }
//               disabled={currentPage === totalPages}
//               className="border-gray-300 text-gray-600 hover:bg-gray-50"
//             >
//               Next
//             </Button>
//           </div>
//         </CardFooter>
//       </Card>
//     </div>
//   );
// };

  const ProductsContent = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const pageSize = 6;
   
  const deleteProduct = async (id) => {
  try {
    // if (!window.confirm("Are you sure you want to delete this product?")) return;
      const willDelete = await swal({
    title: "Are you sure?",
    text: "Once deleted, you will not be able to recover this product!",
    icon: "warning",
    buttons: ["No", "Yes"],
    dangerMode: true,
  });

  if (!willDelete) return;

    const token = localStorage.getItem("token");

    const response = await axios.delete(`http://localhost:3000/api/product/deleteProduct/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.data.success) {
      alert("Product deleted successfully");
      toast.success("Product deleted successfully");

    }
  } catch (error) {
    console.error("Error deleting product:", error);
    alert("Failed to delete product: " + (error.response?.data?.error || error.message));
  }
};

  useEffect(() => {
    const fetchRecentProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/product/getAll");
        if (res.data.success) {
          setProducts(res.data.products);
        }
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };
    

    fetchRecentProducts();
  }, []);

  const categories = [...new Set(products.map((p) => p.productCategory))];

  // Apply search and category filter
  const filteredProducts = (products || []).filter((product) =>
    product.productName?.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === "All" || product.productCategory === selectedCategory)
  );

  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const groupedProducts = [...new Set(paginatedProducts.map((p) => p.productCategory))].map(
    (category) => ({
      category,
      items: paginatedProducts.filter((p) => p.productCategory === category),
    })
  );

  return (
    <div className="space-y-6">
      <Card className="transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Products</CardTitle>
          <CardDescription>Manage your product listings</CardDescription>
        </CardHeader>

        <CardContent>
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="max-w-xs"
              />
              <Button
                variant="outline"
                className="border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                Filter
              </Button>
            </div>
          </div>

          {/* Category Buttons */}
          <div className="flex flex-wrap gap-2 mb-4">
            <Button
              variant={selectedCategory === "All" ? "default" : "outline"}
              onClick={() => setSelectedCategory("All")}
              className="capitalize"
            >
              All
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className="capitalize"
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Products by Category */}
          <div className="w-full space-y-8">
  {groupedProducts.map(({ category, items }) => (
    <div key={category} className="space-y-4">
      <h3 className="text-xl text-gray-800 font-semibold capitalize border-b pb-2">
        {category} ({items.length})
      </h3>

      {items.length > 0 ? (
        <ul className="divide-y divide-gray-200">
          {items.map((product) => (
            <li
              key={product.id}
              className="py-4 flex gap-4 items-center"
            >
              <div className="w-20 h-20 rounded border overflow-hidden">
                <img
                  src={
                    product.productImage
                      ? `http://localhost:3000/uploads/${product.productImage}`
                      : "/placeholder-product.jpg"
                  }
                  alt={product.productName}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">
                  {product.productName}
                </h4>
                <p className="text-sm text-gray-500">
                  {product.productCategory}
                </p>
                <p className="text-sm text-gray-700 mt-1 font-semibold">
                  ${parseFloat(product.productPrice).toFixed(2)}
                </p>
              </div>
              <Button
                onClick={() => navigate(`/livepreview2/${product.id}`)}
                variant="outline"
                size="sm"
                className="border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                View
              </Button>
              <Button
                onClick={() => navigate(`/livepreview2/${product.id}`)}
                variant="outline"
                size="sm"
                className="border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                Report
              </Button>
              <Button
                onClick={() => navigate(`/livepreview2/${product.id}`)}
                variant="outline"
                size="sm"
                className="border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                Block
              </Button>
             <Button
                     onClick={() => deleteProduct(product.id)}
                     variant="destructive"
                     size="sm"
                    className="text-white bg-red-600 hover:bg-red-700"
                        >
                     Delete
                 </Button>

            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-500 px-2">
          No products found in this category.
        </p>
      )}
    </div>
  ))}
</div>

        </CardContent>

        {/* Pagination Footer */}
        <CardFooter className="flex flex-col md:flex-row justify-between gap-4">
          <p className="text-sm text-gray-500">
            Showing{" "}
            {filteredProducts.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}{" "}
            to {Math.min(currentPage * pageSize, filteredProducts.length)} of{" "}
            {filteredProducts.length} products
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="border-gray-300 text-gray-600 hover:bg-gray-50"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="border-gray-300 text-gray-600 hover:bg-gray-50"
            >
              Next
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};
 
  const DealContent = () => (
    <div className="space-y-6">
      <Card className="transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Deals & Discounts</CardTitle>
          <CardDescription>Create and manage special offers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Input placeholder="Search deals..." className="max-w-xs" />
              <Button variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-50">
                Filter
              </Button>
            </div>
            <Button className="bg-indigo-600 hover:bg-indigo-700">Create Deal</Button>
          </div>
         
          <Table>
  <TableHeader>
    <TableRow className="hover:bg-transparent">
      <TableHead className="text-gray-600">ID</TableHead>
      <TableHead className="text-gray-600">Date</TableHead>
      <TableHead className="text-gray-600">Referral Code</TableHead>
      <TableHead className="text-gray-600">Status</TableHead>
      <TableHead className="text-gray-600">Commission</TableHead>
    </TableRow>
  </TableHeader>
  {/* <TableBody>
    {referalHistory.length > 0 ? (
      referalHistory.map((referal) => (
        <TableRow key={referal.id} className="hover:bg-gray-50 transition-colors">
          <TableCell>{referal.id}</TableCell>
          <TableCell>{new Date(referal.created_at).toLocaleDateString()}</TableCell>
          <TableCell>{referal.referal_code}</TableCell>
          <TableCell>
            <span className={`px-2 py-1 rounded-full text-xs ${
              referal.status === 'completed' ? 'bg-green-100 text-green-800' :
              referal.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {referal.status}
            </span>
          </TableCell>
          <TableCell>${referal.commission?.toFixed(2)}</TableCell>
        </TableRow>
      ))
    ) : (
      <TableRow>
        <TableCell colSpan={5} className="text-center py-4 text-gray-500">
          No referral history found
        </TableCell>
      </TableRow>
    )}
  </TableBody> */}
</Table>
        </CardContent>
      </Card>
     
      <Card className="transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Create New Deal</CardTitle>
          <CardDescription>Set up a special offer for your products</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600" htmlFor="dealName">
                Deal Name
              </label>
              <Input id="dealName" placeholder="e.g., Summer Sale" className="focus:border-indigo-400" />
            </div>
           
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600" htmlFor="discount">
                  Discount (%)
                </label>
                <Input id="discount" type="number" placeholder="10" className="focus:border-indigo-400" />
              </div>
             
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600" htmlFor="dealType">
                  Deal Type
                </label>
                <select
                  id="dealType"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus:border-indigo-400"
                >
                  <option value="">Select type</option>
                  <option value="percentage">Percentage Off</option>
                  <option value="fixed">Fixed Amount</option>
                  <option value="bogo">Buy One Get One</option>
                </select>
              </div>
            </div>
           
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600" htmlFor="startDate">
                  Start Date
                </label>
                <Input id="startDate" type="date" className="focus:border-indigo-400" />
              </div>
             
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600" htmlFor="endDate">
                  End Date
                </label>
                <Input id="endDate" type="date" className="focus:border-indigo-400" />
              </div>
            </div>
           
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600" htmlFor="products">
                Select Products
              </label>
              <select
                id="products"
                multiple
                className="flex h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus:border-indigo-400"
              >
                <option value="1">Product 1</option>
                <option value="2">Product 2</option>
                <option value="3">Product 3</option>
                <option value="4">Product 4</option>
                <option value="5">Product 5</option>
              </select>
            </div>
           
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600" htmlFor="description">
                Description
              </label>
              <textarea
                id="description"
                rows={3}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus:border-indigo-400"
                placeholder="Describe the deal..."
              />
            </div>
           
            <div className="pt-4">
              <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">Create Deal</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
 
  const MessagesContent = () => (
    // <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    //   <Card className="lg:col-span-1 transition-all hover:shadow-lg">
    //     <CardHeader>
    //       <CardTitle className="text-gray-800">Conversations</CardTitle>
    //       <CardDescription>Your recent messages</CardDescription>
    //     </CardHeader>
    //     <CardContent>
    //       <div className="space-y-4">
    //         {[1, 2, 3, 4, 5].map((i) => (
    //           <div
    //             key={i}
    //             className={`p-3 rounded-lg cursor-pointer transition-colors ${
    //               i === 1 ? 'bg-indigo-50 border border-indigo-200' : 'hover:bg-gray-100'
    //             }`}
    //           >
    //             <div className="flex items-center gap-3">
    //               <Avatar>
    //                 <AvatarImage src={`https://i.pravatar.cc/150?img=${i + 10}`} />
    //                 <AvatarFallback>U{i}</AvatarFallback>
    //               </Avatar>
    //               <div className="flex-1">
    //                 <h4 className="font-medium text-gray-800">User {i}</h4>
    //                 <p className="text-sm text-gray-500 truncate">
    //                   {i % 2 === 0 ? 'Hello, I have a question about...' : 'Thanks for your help with...'}
    //                 </p>
    //               </div>
    //               <div className="text-xs text-gray-400">2{i}m ago</div>
    //             </div>
    //           </div>
    //         ))}
    //       </div>
    //     </CardContent>
    //   </Card>
     
    //   <Card className="lg:col-span-2 transition-all hover:shadow-lg">
    //     <CardHeader>
    //       <div className="flex items-center gap-3">
    //         <Avatar>
    //           <AvatarImage src="https://i.pravatar.cc/150?img=11" />
    //           <AvatarFallback>U1</AvatarFallback>
    //         </Avatar>
    //         <div>
    //           <CardTitle className="text-gray-800">User 1</CardTitle>
    //           <CardDescription>Active now</CardDescription>
    //         </div>
    //       </div>
    //     </CardHeader>
    //     <CardContent>
    //       <div className="space-y-4 h-[400px] overflow-y-auto">
    //         {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
    //           <div
    //             key={i}
    //             className={`flex ${i % 2 === 0 ? 'justify-end' : 'justify-start'}`}
    //           >
    //             <div
    //               className={`max-w-xs lg:max-w-md p-3 rounded-lg transition-colors ${
    //                 i % 2 === 0
    //                   ? 'bg-indigo-600 text-white rounded-br-none'
    //                   : 'bg-gray-200 rounded-bl-none'
    //               }`}
    //             >
    //               <p>
    //                 {i % 2 === 0
    //                   ? 'Hello! How can I help you today?'
    //                   : 'I have a question about my recent order #ORD-001'}
    //               </p>
    //               <p className={`text-xs mt-1 ${
    //                 i % 2 === 0 ? 'text-indigo-200' : 'text-gray-500'
    //               }`}>
    //                 {i % 2 === 0 ? '2m ago' : '5m ago'}
    //               </p>
    //             </div>
    //           </div>
    //         ))}
    //       </div>
         
    //       <div className="mt-4 flex gap-2">
    //         <Input placeholder="Type your message..." className="focus:border-indigo-400" />
    //         <Button className="bg-indigo-600 hover:bg-indigo-700">Send</Button>
    //       </div>
    //     </CardContent>
    //   </Card>
    // </div>
    <ChatPage />
  );
 
  // const DomainAuctionContent = () => (
  //   <div className="space-y-6">
  //     <Card className="transition-all hover:shadow-lg">
  //       <CardHeader>
  //         <CardTitle className="text-gray-800">Domain Auctions</CardTitle>
  //         <CardDescription>Manage domain listings and bids</CardDescription>
  //       </CardHeader>
  //       <CardContent>
  //         <div className="flex items-center justify-between mb-4">
  //           <div className="flex items-center gap-2">
  //             <Input placeholder="Search domains..." className="max-w-xs" />
  //             <Button variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-50">
  //               Filter
  //             </Button>
  //           </div>
  //           <Button className="bg-indigo-600 hover:bg-indigo-700">Add Domain</Button>
  //         </div>
         
  //         <Table>
  //           <TableHeader>
  //             <TableRow className="hover:bg-transparent">
  //               <TableHead className="text-gray-600">Domain</TableHead>
  //               <TableHead className="text-gray-600">Seller</TableHead>
  //               <TableHead className="text-gray-600">Starting Price</TableHead>
  //               <TableHead className="text-gray-600">Current Bid</TableHead>
  //               <TableHead className="text-gray-600">Bids</TableHead>
  //               <TableHead className="text-gray-600">Ends In</TableHead>
  //               <TableHead className="text-gray-600">Status</TableHead>
  //               <TableHead className="text-gray-600">Actions</TableHead>
  //             </TableRow>
  //           </TableHeader>
  //           <TableBody>
  //             {[1, 2, 3, 4, 5].map((i) => (
  //               <TableRow key={i} className="hover:bg-gray-50 transition-colors">
  //                 <TableCell>example{i}.com</TableCell>
  //                 <TableCell>Seller {i}</TableCell>
  //                 <TableCell>${(i * 500).toFixed(2)}</TableCell>
  //                 <TableCell>${(i * 750).toFixed(2)}</TableCell>
  //                 <TableCell>{i * 3}</TableCell>
  //                 <TableCell>{i} day{i > 1 ? 's' : ''}</TableCell>
  //                 <TableCell>
  //                   <span className={`px-2 py-1 rounded-full text-xs ${
  //                     i % 3 === 0 ? 'bg-green-100 text-green-800' :
  //                     i % 3 === 1 ? 'bg-yellow-100 text-yellow-800' :
  //                     'bg-red-100 text-red-800'
  //                   }`}>
  //                     {i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Pending' : 'Closed'}
  //                   </span>
  //                 </TableCell>
  //                 <TableCell>
  //                   <div className="flex gap-2">
  //                     <Button variant="outline" size="sm" className="border-indigo-300 text-indigo-600 hover:bg-indigo-50">
  //                       View
  //                     </Button>
  //                     <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
  //                       Edit
  //                     </Button>
  //                   </div>
  //                 </TableCell>
  //               </TableRow>
  //             ))}
  //           </TableBody>
  //         </Table>
  //       </CardContent>
  //       <CardFooter className="flex justify-between">
  //         <p className="text-sm text-gray-500">Showing 1 to 5 of 15 domains</p>
  //         <div className="flex gap-2">
  //           <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
  //             Previous
  //           </Button>
  //           <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
  //             Next
  //           </Button>
  //         </div>
  //       </CardFooter>
  //     </Card>
     
  //     <Card className="transition-all hover:shadow-lg">
  //       <CardHeader>
  //         <CardTitle className="text-gray-800">Add New Domain</CardTitle>
  //         <CardDescription>List a domain for auction</CardDescription>
  //       </CardHeader>
  //       <CardContent>
  //         <form className="space-y-4">
  //           <div className="space-y-2">
  //             <label className="text-sm font-medium text-gray-600" htmlFor="domain">
  //               Domain Name
  //             </label>
  //             <div className="flex gap-2">
  //               <Input id="domain" placeholder="example" className="focus:border-indigo-400" />
  //               <select
  //                 className="flex h-10 w-24 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus:border-indigo-400"
  //               >
  //                 <option>.com</option>
  //                 <option>.net</option>
  //                 <option>.org</option>
  //                 <option>.io</option>
  //               </select>
  //             </div>
  //           </div>
           
  //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  //             <div className="space-y-2">
  //               <label className="text-sm font-medium text-gray-600" htmlFor="startPrice">
  //                 Starting Price ($)
  //               </label>
  //               <Input id="startPrice" type="number" placeholder="500" className="focus:border-indigo-400" />
  //             </div>
             
  //             <div className="space-y-2">
  //               <label className="text-sm font-medium text-gray-600" htmlFor="reservePrice">
  //                 Reserve Price ($)
  //               </label>
  //               <Input id="reservePrice" type="number" placeholder="1000" className="focus:border-indigo-400" />
  //             </div>
  //           </div>
           
  //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  //             <div className="space-y-2">
  //               <label className="text-sm font-medium text-gray-600" htmlFor="startDate">
  //                 Start Date
  //               </label>
  //               <Input id="startDate" type="date" className="focus:border-indigo-400" />
  //             </div>
             
  //             <div className="space-y-2">
  //               <label className="text-sm font-medium text-gray-600" htmlFor="endDate">
  //                 End Date
  //               </label>
  //               <Input id="endDate" type="date" className="focus:border-indigo-400" />
  //             </div>
  //           </div>
           
  //           <div className="space-y-2">
  //             <label className="text-sm font-medium text-gray-600" htmlFor="description">
  //               Description
  //             </label>
  //             <textarea
  //               id="description"
  //               rows={3}
  //               className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus:border-indigo-400"
  //               placeholder="Describe the domain..."
  //             />
  //           </div>
           
  //           <div className="pt-4">
  //             <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">List Domain</Button>
  //           </div>
  //         </form>
  //       </CardContent>
  //     </Card>
  //   </div>
  // );
 
 const DomainAuctionContent = () => {
  const [domains, setDomains] = useState([]);

  useEffect(() => {
    fetchDomains();
  }, []);



  const fetchDomains = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/domains/admin/all");
      setDomains(res.data);
    } catch (err) {
      console.error("Error fetching domains:", err);
    }
  };

  const handlePauseToggle = async (id) => {
  try {
    const res = await axios.patch(`http://localhost:3000/api/domains/${id}/status`);
    const updatedStatus = res.data.status;

    // Update local state
    setDomains(prev =>
      prev.map(d =>
        d.id === id ? { ...d, status: updatedStatus } : d
      )
    );
  } catch (err) {
    console.error("Error toggling status:", err);
    alert("Failed to update status");
  }
};



  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this domain?");
    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:3000/api/domains/${id}`);
      setDomains(domains.filter(domain => domain.id !== id));
      toast.success("Domain deleted successfully!");
    } catch (err) {
      console.error("Error deleting domain:", err);
      toast.error("Failed to delete domain");
    }
  };

  return (
    <div className="space-y-6">
      <Card className="transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Domain Auctions</CardTitle>
          <CardDescription>Manage domain listings and bids</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Input placeholder="Search domains..." className="max-w-xs" />
              <Button variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-50">Filter</Button>
            </div>
            <Button className="bg-indigo-600 hover:bg-indigo-700">Add Domain</Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Domain</TableHead>
                <TableHead>Seller</TableHead>
                <TableHead>Reserve</TableHead>
                <TableHead>Current Bid</TableHead>
                <TableHead>Bids</TableHead>
                <TableHead>Ends In</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {domains.map((domain) => (
                <TableRow key={domain.id}>
                  <TableCell>{domain.domain_name}</TableCell>
                  <TableCell>{domain.seller_name || "N/A"}</TableCell>
                  <TableCell>${domain.reserve_range}</TableCell>
                  <TableCell>${domain.current_bid}</TableCell>
                  <TableCell>{domain.bids}</TableCell>
                  <TableCell>{domain.time_left}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      domain.time_left.includes("d") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}>
                      {domain.time_left.includes("d") ? "Active" : "Ended"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2 hover:opacity-80 transition-opacity">
                      <Button  variant="outline" size="sm">View</Button>
                      {/* <Button className="text-white bg-green-400 hover:scale-109" variant="outline" size="sm">Resume</Button> */}
                     <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePauseToggle(domain.id)}
                    >
                      {domain.status === "paused" ? "Resume" : "Pause"}
                    </Button>

                    
                      <Button
                        variant="destructive"
                        className={"text-white bg-red-600 hover:bg-red-700"}
                        size="sm"
                        onClick={() => handleDelete(domain.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="flex justify-between">
          <p className="text-sm text-gray-500">Showing {domains.length} domains</p>
        </CardFooter>
      </Card>
    </div>
  );
};

  const AdvertisementContent = () => (
    // <div className="space-y-6">
    //   <Card className="transition-all hover:shadow-lg">
    //     <CardHeader>
    //       <CardTitle className="text-gray-800">Advertisements</CardTitle>
    //       <CardDescription>Manage your ads and campaigns</CardDescription>
    //     </CardHeader>
    //     <CardContent>
    //       <div className="flex items-center justify-between mb-4">
    //         <div className="flex items-center gap-2">
    //           <Input placeholder="Search ads..." className="max-w-xs" />
    //           <Button variant="outline" className="border-gray-300 text-gray-600 hover:bg-gray-50">
    //             Filter
    //           </Button>
    //         </div>
    //         <Button className=" bg-indigo-600 hover:bg-indigo-700">Create Ad</Button>
    //       </div>
         
    //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    //         {[1, 2, 3, 4, 5, 6].map((i) => (
    //           <Card key={i} className="transition-all hover:shadow-md hover:border-indigo-100">
    //             <div className="relative aspect-video overflow-hidden rounded-t-lg">
    //               <img
    //                 src={`https://source.unsplash.com/random/600x400/?ad,${i}`}
    //                 alt="Advertisement"
    //                 className="object-cover w-full h-full transition-transform hover:scale-105"
    //               />
    //               <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-sm">
    //                 <span className={`h-3 w-3 rounded-full block ${
    //                   i % 3 === 0 ? 'bg-green-500' : i % 3 === 1 ? 'bg-yellow-500' : 'bg-red-500'
    //                 }`} />
    //               </div>
    //             </div>
    //             <CardContent className="p-4">
    //               <h3 className="font-medium text-gray-800">Ad Campaign {i}</h3>
    //               <p className="text-sm text-gray-500 mt-1">Impressions: {i * 1000}</p>
    //               <p className="text-sm text-gray-500">Clicks: {i * 50}</p>
    //               <div className="mt-4">
    //                 <Progress value={i * 20} className="h-2 bg-gray-200" indicatorColor="bg-indigo-600" />
    //                 <p className="text-xs text-gray-500 mt-1">
    //                   {i * 20}% of budget used (${i * 200} of ${i * 1000})
    //                 </p>
    //               </div>
    //               <div className="flex gap-2 mt-4">
    //                 <Button variant="outline" size="sm" className="border-indigo-300 text-indigo-600 hover:bg-indigo-50">
    //                   Edit
    //                 </Button>
    //                 <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
    //                   Stats
    //                 </Button>
    //               </div>
    //             </CardContent>
    //           </Card>
    //         ))}
    //       </div>
    //     </CardContent>
    //     <CardFooter className="flex justify-between">
    //       <p className="text-sm text-gray-500">Showing 1 to 6 of 12 ads</p>
    //       <div className="flex gap-2">
    //         <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
    //           Previous
    //         </Button>
    //         <Button variant="outline" size="sm" className="border-gray-300 text-gray-600 hover:bg-gray-50">
    //           Next
    //         </Button>
    //       </div>
    //     </CardFooter>
    //   </Card>
     
    //   <Card className="transition-all hover:shadow-lg">
    //     <CardHeader>
    //       <CardTitle className="text-gray-800">Create New Ad</CardTitle>
    //       <CardDescription>Set up a new advertising campaign</CardDescription>
    //     </CardHeader>
    //     <CardContent>
    //       <form className="space-y-4">
    //         <div className="space-y-2">
    //           <label className="text-sm font-medium text-gray-600" htmlFor="adName">
    //             Campaign Name
    //           </label>
    //           <Input id="adName" placeholder="e.g., Summer Promotion" className="focus:border-indigo-400" />
    //         </div>
           
    //         <div className="space-y-2">
    //           <label className="text-sm font-medium text-gray-600" htmlFor="adImage">
    //             Ad Image
    //           </label>
    //           <Input id="adImage" type="file" className="focus:border-indigo-400" />
    //         </div>
           
    //         <div className="space-y-2">
    //           <label className="text-sm font-medium text-gray-600" htmlFor="adUrl">
    //             Destination URL
    //           </label>
    //           <Input id="adUrl" placeholder="https://example.com/promo" className="focus:border-indigo-400" />
    //         </div>
           
    //         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    //           <div className="space-y-2">
    //             <label className="text-sm font-medium text-gray-600" htmlFor="startDate">
    //               Start Date
    //             </label>
    //             <Input id="startDate" type="date" className="focus:border-indigo-400" />
    //           </div>
             
    //           <div className="space-y-2">
    //             <label className="text-sm font-medium text-gray-600" htmlFor="endDate">
    //               End Date
    //             </label>
    //             <Input id="endDate" type="date" className="focus:border-indigo-400" />
    //           </div>
    //         </div>
           
    //         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    //           <div className="space-y-2">
    //             <label className="text-sm font-medium text-gray-600" htmlFor="budget">
    //               Total Budget ($)
    //             </label>
    //             <Input id="budget" type="number" placeholder="1000" className="focus:border-indigo-400" />
    //           </div>
             
    //           <div className="space-y-2">
    //             <label className="text-sm font-medium text-gray-600" htmlFor="dailyBudget">
    //               Daily Budget ($)
    //             </label>
    //             <Input id="dailyBudget" type="number" placeholder="50" className="focus:border-indigo-400" />
    //           </div>
    //         </div>
           
    //         <div className="space-y-2">
    //           <label className="text-sm font-medium text-gray-600" htmlFor="targeting">
    //             Targeting
    //           </label>
    //           <select
    //             id="targeting"
    //             multiple
    //             className="flex h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus:border-indigo-400"
    //           >
    //             <option value="all">All Users</option>
    //             <option value="new">New Users</option>
    //             <option value="returning">Returning Users</option>
    //             <option value="us">United States</option>
    //             <option value="uk">United Kingdom</option>
    //             <option value="ca">Canada</option>
    //           </select>
    //         </div>
           
    //         <div className="pt-4">
    //           <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">Create Campaign</Button>
    //         </div>
    //       </form>
    //     </CardContent>
    //   </Card>
    // </div>
    <Ad/>
  );
   
const CouponApprovalContent = () => {
  const [search, setSearch] = useState("");
  const [pendingCoupons, setPendingCoupons] = useState([]);
  const [approvedCoupons, setApprovedCoupons] = useState([]);
  const [rejectedCoupons, setRejectedCoupons] = useState([]);

  // Fetch pending coupons
  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/admin/pending-coupons");
      setPendingCoupons(res.data);
    } catch (err) {
      console.error("Failed to fetch coupon requests:", err);
    }
  };

  // Fetch approved coupons
  const fetchApproved = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/admin/approved-coupons");
      setApprovedCoupons(res.data);
    } catch (err) {
      console.error("Failed to fetch approved coupons:", err);
    }
  };

  // Fetch rejected coupons
  const fetchRejected = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/admin/rejected-coupons");
      setRejectedCoupons(res.data);
    } catch (err) {
      console.error("Failed to fetch rejected coupons:", err);
    }
  };

  useEffect(() => {
    fetchRequests();
    fetchApproved();
    fetchRejected();
  }, []);

  // Handle approve or reject
  const handleAction = async (id, action) => {
    try {
      await axios.post("http://localhost:3000/api/admin/coupon-action", {
        id,
        action,
      });

      const updated = pendingCoupons.find((c) => c.id === id);
      setPendingCoupons((prev) => prev.filter((c) => c.id !== id));

      if (action === "approve" && updated) {
        setApprovedCoupons((prev) => [...prev, updated]);
      } else if (action === "reject" && updated) {
        setRejectedCoupons((prev) => [...prev, updated]);
      }
    } catch (err) {
      console.error("Error updating coupon:", err);
    }
  };

  // Search filter for pending coupons
  const filtered = pendingCoupons.filter((r) =>
    r.coupon_code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-10">
      {/* Pending Coupon Section */}
      <Card className="transition-all hover:shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-800">Pending Coupon Requests</CardTitle>
          <CardDescription>Approve or reject seller coupon requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <Input
              placeholder="Search coupon codes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-xs"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.length > 0 ? (
              filtered.map((req) => (
                <Card key={req.id} className="hover:shadow-md border border-gray-200">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-800 mb-1">
                      Coupon: <span className="text-indigo-600">{req.coupon_code}</span>
                    </h3>
                    <p className="text-sm text-gray-600 mb-1">Seller ID: {req.seller_id}</p>
                    <p className="text-sm text-gray-600 mb-1">Product ID: {req.product_id}</p>
                    <p className="text-xs text-gray-400 mb-4">
                      Requested on: {new Date(req.created_at).toLocaleString()}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleAction(req.id, "approve")}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        className="bg-red-600 text-white hover:bg-red-700"
                        variant="destructive"
                        onClick={() => handleAction(req.id, "reject")}
                      >
                        Reject
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No pending requests.</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Approved Coupons Section */}
      <div>
        <h2 className="text-lg font-bold text-green-700 mb-2">Approved Coupons</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {approvedCoupons.length > 0 ? (
            approvedCoupons.map((coupon) => (
              <Card key={coupon.id} className="border border-green-300 bg-green-50">
                <CardContent className="p-4">
                  <p className="font-semibold text-green-800">✅ {coupon.coupon_code}</p>
                  <p className="text-sm text-gray-600">
                    Seller ID: {coupon.seller_id} | Product ID: {coupon.product_id}
                  </p>
                </CardContent>
              </Card>
            ))
          ) : (
            <p className="text-sm text-gray-500">No approved coupons yet.</p>
          )}
        </div>
      </div>

      {/* Rejected Coupons Section */}
      <div>
        <h2 className="text-lg font-bold text-red-600 mb-2">Rejected Coupons</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rejectedCoupons.length > 0 ? (
            rejectedCoupons.map((coupon) => (
              <Card key={coupon.id} className="border border-red-300 bg-red-50">
                <CardContent className="p-4">
                  <p className="font-semibold text-red-800">❌ {coupon.coupon_code}</p>
                  <p className="text-sm text-gray-600">
                    Seller ID: {coupon.seller_id} | Product ID: {coupon.product_id}
                  </p>
                </CardContent>
              </Card>
            ))
          ) : (
            <p className="text-sm text-gray-500">No rejected coupons yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

  return (
<div className="flex flex-col md:flex-row min-h-screen bg-gray-50 dark:bg-gray-900">
  
  <aside className={`${windowWidth < 768 ? 'w-full' : 'w-64'} bg-white dark:bg-gray-800 p-6 border-r border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200`}>
    <div className="mb-8">
      <h1 
        onClick={() => navigate('/')} 
        className="text-xl font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-2 cursor-pointer transition-colors hover:text-indigo-700 dark:hover:text-indigo-300"
      >
        <img src="/coddor.png" alt="Codder"  /> 
      </h1>
      <p className="text-lg text-gray-500 dark:text-gray-400 mt-1 ml-5">Admin Dashboard</p>
      <hr/>
    </div>
   
    <nav className="space-y-1">
      {visibleTabs.map((item) => (
        <button
          key={item.tab}
          onClick={() => setActiveTab(item.tab)}
          className={`flex items-center w-full p-3 cursor-pointer rounded-lg transition-all duration-200 ${
            activeTab === item.tab
              ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 shadow-sm'
              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <item.icon size={18} className="mr-3" />
          <span className="text-sm font-medium">{item.label}</span>
          {item.badge && (
            <span className="ml-auto bg-indigo-500 dark:bg-indigo-600 text-white text-xs px-2 py-1 rounded-full">
              {item.badge}
            </span>
          )}
        </button>
      ))}

    </nav>
  </aside>

  {/* Main Content */}
  <main className="flex-1 p-6 overflow-auto bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
    <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
        {activeTab === 'dashboard' ? 'Dashboard Overview' :
         activeTab === 'support' ? 'Customer Support' :
         activeTab === 'affiliate' ? 'Affiliate Program' :
         activeTab === 'wallet' ? 'Wallet Management' :
         activeTab === 'history' ? 'Order History' :
         activeTab === 'user' ? 'User Management' :
         activeTab === 'products' ? 'Product Catalog' :
         activeTab === 'deal' ? 'Deals & Discounts' :
         activeTab === 'messages' ? 'Messages' :
         activeTab === 'domain-auction' ? 'Domain Auctions' :
         activeTab === 'advertisement' ? 'Advertisement Management' :
         activeTab === 'coupon-approval' ? 'Coupon Approvals' :        
         activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace('-', ' ')}
      </h1>
      
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-2 border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <Settings size={16} />
              <span>Settings</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent 
            className="w-48 border border-gray-200 dark:border-gray-700 shadow-lg bg-white dark:bg-gray-800"
            align="end"
          >
            <DropdownMenuItem 
              onClick={() => setActiveTab('update')}
              className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <UserRoundCog className="mr-2 h-4 w-4" />
              <span>Account</span>
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => alert('Help center')}
              className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <HelpCircle className="mr-2 h-4 w-4" />
              <span>Help</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
            <DropdownMenuItem 
              onClick={handleLogout}
              className="cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 focus:text-red-600"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
   
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors duration-200">
      {renderContent()}
    </div>
  </main>
</div>
  );
};

export default Dashboard;