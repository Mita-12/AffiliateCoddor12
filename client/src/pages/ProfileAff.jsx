// import React, { useState,useEffect } from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import { Copy, Edit, Lock, X, Settings, BarChart2, Users, DollarSign, Globe, CreditCard, Bell, Shield } from 'lucide-react';
// import { toast } from 'sonner';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
// } from '@/components/ui/dialog';
// import { Label } from '@/components/ui/label';
// import { Progress } from '@/components/ui/progress';
// import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
// import { Badge } from '@/components/ui/badge';
// import { useParams } from 'react-router-dom';

// const AffiliateProfile = () => {
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
//   const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
//   const [isCopied, setIsCopied] = useState(false);
//   const [activeTab, setActiveTab] = useState('overview');
// const [userName, setUserName] = useState('');
//   const [email, setEmail] = useState('');
//     const [userImage, setUserImage] = useState('');
//   const { id } = useParams();



//    useEffect(() => {
//   const fetchAffiliateData = async () => {
//     try {
//       const response = await fetch(`/api/affiliate/profile?userId=${userId}`);
//       const data = await response.json();

//       if (data.success) {
//         setUserName(data.user.name);
//         setEmail(data.user.email);
//         setUserImage(data.user.image);
//         // Also store in localStorage if this is the current user
//         if (!userId) {
//           localStorage.setItem('affiliate', JSON.stringify({
//             userName: data.user.name,
//             email: data.user.email,
//             userImage: data.user.image
//           }));
//         }
//         return; // Exit if API call succeeded
//       }
//     } catch (error) {
//       console.error('Error fetching affiliate data:', error);
//     }

//     // Fallback to local storage if no userId provided or API call failed
//     const storedUser = localStorage.getItem('affiliate');
//     if (storedUser) {
//       const user = JSON.parse(storedUser);
//       setUserName(user.userName);
//       setEmail(user.email);
//       setUserImage(user.userImage); 
//     }
//   };

//   fetchAffiliateData();
// }, [userId]); // Only userId as dependency

//   const user = {
//   name: userName,
//     email: email,
//       userImage: userImage,

//     affiliateCount: 12,
//     referralCode: 'AFF123XYZ',
//     totalEarnings: 1250,
//     monthlyEarnings: 320,
//     targetEarnings: 2000,
//     joinedDate: '2024-12-15',
//     status: 'Active',
//     tier: 'Gold',
//     website: 'https://johndoe.com',
//     paymentMethod: 'PayPal',
//     notificationsEnabled: true,
//     twoFactorEnabled: false,
//     performance: [
//       { month: 'Jan', conversions: 45 },
//       { month: 'Feb', conversions: 68 },
//       { month: 'Mar', conversions: 72 },
//       { month: 'Apr', conversions: 89 },
//     ],
//     recentReferrals: [
//       { name: 'Sarah Smith', date: '2024-05-12', status: 'Active', earnings: 85 },
//       { name: 'Mike Johnson', date: '2024-05-08', status: 'Pending', earnings: 0 },
//       { name: 'Emma Wilson', date: '2024-04-28', status: 'Active', earnings: 120 },
//     ]
//   };

//   const handleCopyReferral = () => {
//     // navigator.clipboard.writeText(https:yourdomain.com/register?ref=${user.referralCode});
//     toast.success('Referral link copied to clipboard!');
//     setIsCopied(true);
//     setTimeout(() => setIsCopied(false), 2000);
//   };

//   const earningsProgress = (user.totalEarnings / user.targetEarnings) * 100;

//   return (
//     <div className="max-w-6xl mx-auto p-6 space-y-6">
//       {/* Header with quick actions */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-gray-800">Affiliate Dashboard</h1>
//         <div className="flex gap-2">
//           <Button variant="outline" size="icon" onClick={() => setIsSettingsModalOpen(true)}>
//             <Settings className="w-4 h-4" />
//           </Button>
//           <Button variant="outline">
//             <BarChart2 className="w-4 h-4 mr-2" />
//             Analytics
//           </Button>
//         </div>
//       </div>

//       <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
//         <TabsList className="grid w-full grid-cols-4 bg-gray-100/50">
//           <TabsTrigger value="overview" className="data-[state=active]:bg-white">
//             <Users className="w-4 h-4 mr-2" /> Overview
//           </TabsTrigger>
//           <TabsTrigger value="performance" className="data-[state=active]:bg-white">
//             <BarChart2 className="w-4 h-4 mr-2" /> Performance
//           </TabsTrigger>
//           <TabsTrigger value="referrals" className="data-[state=active]:bg-white">
//             <Users className="w-4 h-4 mr-2" /> Referrals
//           </TabsTrigger>
//           <TabsTrigger value="earnings" className="data-[state=active]:bg-white">
//             <DollarSign className="w-4 h-4 mr-2" /> Earnings
//           </TabsTrigger>
//         </TabsList>

//         <TabsContent value="overview" className="space-y-6">
//           <Card className="shadow-sm bg-gradient-to-br from-blue-50/30 to-purple-50/30 border-0">
//             <CardHeader className="flex flex-col items-center p-8">
//               <div className="relative">
//                 <Avatar className="w-32 h-32 mb-4 shadow-md">
//                   <AvatarImage src={user.userImage}  />
//                   <AvatarFallback className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-white">
//                     {user.name[0]}
//                   </AvatarFallback>
//                 </Avatar>
//                 <Badge className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-600 text-white">
//                   {user.tier} Tier
//                 </Badge>
//               </div>
//               <CardTitle className="text-2xl font-bold text-gray-800">{user.name}</CardTitle>
//               <p className="text-sm text-gray-600">{user.email}</p>
//               <div className="mt-2 px-4 py-1 bg-green-100/80 text-green-800 text-xs font-medium rounded-full backdrop-blur-sm">
//                 {user.status}
//               </div>
//             </CardHeader>

//             <CardContent className="grid gap-6 p-8 pt-0">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 <div className="space-y-2">
//                   <Label className="block text-sm font-medium mb-2 text-gray-600">
//                     Referral Code
//                   </Label>
//                   <div className="flex items-center gap-2">
//                     <Input disabled value={user.referralCode} className="bg-white/80 font-mono" />
//                     <Button
//                       variant={isCopied ? 'default' : 'outline'}
//                       size="icon"
//                       onClick={handleCopyReferral}
//                       className={isCopied ? 'bg-green-500 hover:bg-green-600' : 'border-gray-300'}
//                     >
//                       <Copy className="w-4 h-4" />
//                     </Button>
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label className="block text-sm font-medium mb-2 text-gray-600">
//                     Website URL
//                   </Label>
//                   <div className="flex items-center gap-2">
//                     <Input disabled value={user.website} className="bg-white/80" />
//                     <Button variant="outline" size="icon" className="border-gray-300">
//                       <Globe className="w-4 h-4" />
//                     </Button>
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label className="block text-sm font-medium mb-2 text-gray-600">
//                     Payment Method
//                   </Label>
//                   <div className="flex items-center gap-2">
//                     <Input disabled value={user.paymentMethod} className="bg-white/80" />
//                     <Button variant="outline" size="icon" className="border-gray-300">
//                       <CreditCard className="w-4 h-4" />
//                     </Button>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
//                 <Card className="bg-white/80 shadow-sm">
//                   <CardContent className="p-4">
//                     <div className="flex items-center justify-between">
//                       <h3 className="text-sm font-medium text-gray-600">Affiliates</h3>
//                       <Users className="w-5 h-5 text-blue-500" />
//                     </div>
//                     <p className="text-2xl font-bold mt-2">{user.affiliateCount}</p>
//                     <p className="text-xs text-green-600 mt-1">+2 this month</p>
//                   </CardContent>
//                 </Card>

//                 <Card className="bg-white/80 shadow-sm">
//                   <CardContent className="p-4">
//                     <div className="flex items-center justify-between">
//                       <h3 className="text-sm font-medium text-gray-600">Total Earnings</h3>
//                       <DollarSign className="w-5 h-5 text-purple-500" />
//                     </div>
//                     <p className="text-2xl font-bold mt-2">${user.totalEarnings.toLocaleString()}</p>
//                     <p className="text-xs text-green-600 mt-1">+${user.monthlyEarnings} this month</p>
//                   </CardContent>
//                 </Card>

//                 <Card className="bg-white/80 shadow-sm">
//                   <CardContent className="p-4">
//                     <div className="flex items-center justify-between">
//                       <h3 className="text-sm font-medium text-gray-600">Target Progress</h3>
//                       <span className="text-xs font-medium">{Math.round(earningsProgress)}%</span>
//                     </div>
//                     <Progress value={earningsProgress} className="h-2 mt-3" />
//                     <p className="text-xs text-gray-500 mt-2">${user.totalEarnings} of ${user.targetEarnings}</p>
//                   </CardContent>
//                 </Card>
//               </div>

//               <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center">
//                 <Button
//                   variant="outline"
//                   className="flex items-center gap-2 border-blue-500 text-blue-600 hover:bg-blue-50"
//                   onClick={() => setIsEditModalOpen(true)}
//                 >
//                   <Edit className="w-4 h-4" />
//                   Edit Profile
//                 </Button>
//                 <Button 
//                   className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
//                   onClick={() => setIsPasswordModalOpen(true)}
//                 >
//                   <Lock className="w-4 h-4" />
//                   Change Password
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         <TabsContent value="performance">
//           <Card className="p-6 bg-white/80 shadow-sm">
//             <CardHeader>
//               <CardTitle className="text-lg">Performance Metrics</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
//                 <p className="text-gray-500">Performance chart would display here</p>
//               </div>
//               <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
//                 {user.performance.map((item) => (
//                   <Card key={item.month} className="p-4 text-center">
//                     <h3 className="text-sm font-medium text-gray-600">{item.month}</h3>
//                     <p className="text-xl font-bold mt-1 text-blue-600">{item.conversions}</p>
//                     <p className="text-xs text-gray-500">conversions</p>
//                   </Card>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>

//         <TabsContent value="referrals">
//           <Card className="p-6 bg-white/80 shadow-sm">
//             <CardHeader>
//               <CardTitle className="text-lg">Recent Referrals</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {user.recentReferrals.map((referral, index) => (
//                   <div key={index} className="flex items-center justify-between p-3 border-b border-gray-100 last:border-0">
//                     <div className="flex items-center gap-3">
//                       <Avatar className="w-8 h-8">
//                         <AvatarFallback className="bg-blue-100 text-blue-600">
//                           {referral.name[0]}
//                         </AvatarFallback>
//                       </Avatar>
//                       <div>
//                         <p className="font-medium">{referral.name}</p>
//                         <p className="text-xs text-gray-500">{referral.date}</p>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-4">
//                       <Badge variant={referral.status === 'Active' ? 'default' : 'secondary'}>
//                         {referral.status}
//                       </Badge>
//                       {referral.earnings > 0 && (
//                         <p className="font-medium text-green-600">${referral.earnings}</p>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//             <CardFooter className="flex justify-center pt-4">
//               <Button variant="outline">View All Referrals</Button>
//             </CardFooter>
//           </Card>
//         </TabsContent>

//         <TabsContent value="earnings">
//           <Card className="p-6 bg-white/80 shadow-sm">
//             <CardHeader>
//               <CardTitle className="text-lg">Earnings Breakdown</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
//                 <p className="text-gray-500">Earnings chart would display here</p>
//               </div>
//               <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <Card className="p-4">
//                   <h3 className="text-sm font-medium text-gray-600">Total Earnings</h3>
//                   <p className="text-2xl font-bold mt-1">${user.totalEarnings.toLocaleString()}</p>
//                 </Card>
//                 <Card className="p-4">
//                   <h3 className="text-sm font-medium text-gray-600">This Month</h3>
//                   <p className="text-2xl font-bold mt-1">${user.monthlyEarnings}</p>
//                 </Card>
//                 <Card className="p-4">
//                   <h3 className="text-sm font-medium text-gray-600">Next Payout</h3>
//                   <p className="text-2xl font-bold mt-1">${Math.round(user.monthlyEarnings * 0.8)}</p>
//                   <p className="text-xs text-gray-500 mt-1">Estimated after fees</p>
//                 </Card>
//               </div>
//             </CardContent>
//             <CardFooter className="flex justify-center pt-4">
//               <Button>Request Payout</Button>
//             </CardFooter>
//           </Card>
//         </TabsContent>
//       </Tabs>

//       {/* Edit Profile Modal */}
//       <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
//         <DialogContent className="sm:max-w-[600px] bg-gradient-to-b from-blue-50/50 to-white">
//           <DialogHeader>
//             <DialogTitle className="text-xl text-gray-800">Edit Profile</DialogTitle>
//             <DialogDescription className="text-gray-600">
//               Update your profile information. Click save when you're done.
//             </DialogDescription>
//           </DialogHeader>
//           <div className="grid gap-4 py-4">
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="name" className="text-right text-gray-600">
//                 Name
//               </Label>
//               <Input id="name" defaultValue={user.name} className="col-span-3 bg-white/80" />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="email" className="text-right text-gray-600">
//                 Email
//               </Label>
//               <Input id="email" defaultValue={user.email} className="col-span-3 bg-white/80" />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="website" className="text-right text-gray-600">
//                 Website
//               </Label>
//               <Input id="website" defaultValue={user.website} className="col-span-3 bg-white/80" />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="photo" className="text-right text-gray-600">
//                 Profile Photo
//               </Label>
//               <Input id="photo" type="file" className="col-span-3 bg-white/80" />
//             </div>
//           </div>
//           <div className="flex justify-end gap-4">
//             <Button 
//               variant="outline" 
//               className="border-gray-300 text-gray-600 hover:bg-gray-50"
//               onClick={() => setIsEditModalOpen(false)}
//             >
//               Cancel
//             </Button>
//             <Button 
//               className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
//               onClick={() => {
//                 setIsEditModalOpen(false);
//                 toast.success('Profile updated successfully!');
//               }}
//             >
//               Save changes
//             </Button>
//           </div>
//         </DialogContent>
//       </Dialog>

//       {/* Change Password Modal */}
//       <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
//         <DialogContent className="sm:max-w-[600px] bg-gradient-to-b from-blue-50/50 to-white">
//           <DialogHeader>
//             <DialogTitle className="text-xl text-gray-800">Change Password</DialogTitle>
//             <DialogDescription className="text-gray-600">
//               Enter your current and new password to update your credentials.
//             </DialogDescription>
//           </DialogHeader>
//           <div className="grid gap-4 py-4">
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="current" className="text-right text-gray-600">
//                 Current Password
//               </Label>
//               <Input 
//                 id="current" 
//                 type="password" 
//                 className="col-span-3 bg-white/80" 
//                 placeholder="Enter current password"
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="new" className="text-right text-gray-600">
//                 New Password
//               </Label>
//               <Input 
//                 id="new" 
//                 type="password" 
//                 className="col-span-3 bg-white/80" 
//                 placeholder="Enter new password"
//               />
//             </div>
//             <div className="grid grid-cols-4 items-center gap-4">
//               <Label htmlFor="confirm" className="text-right text-gray-600">
//                 Confirm Password
//               </Label>
//               <Input 
//                 id="confirm" 
//                 type="password" 
//                 className="col-span-3 bg-white/80" 
//                 placeholder="Confirm new password"
//               />
//             </div>
//           </div>
//           <div className="flex justify-end gap-4">
//             <Button 
//               variant="outline" 
//               className="border-gray-300 text-gray-600 hover:bg-gray-50"
//               onClick={() => setIsPasswordModalOpen(false)}
//             >
//               Cancel
//             </Button>
//             <Button 
//               className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
//               onClick={() => {
//                 setIsPasswordModalOpen(false);
//                 toast.success('Password changed successfully!');
//               }}
//             >
//               Update Password
//             </Button>
//           </div>
//         </DialogContent>
//       </Dialog>

//       {/* Settings Modal */}
//       <Dialog open={isSettingsModalOpen} onOpenChange={setIsSettingsModalOpen}>
//         <DialogContent className="sm:max-w-[600px] bg-gradient-to-b from-blue-50/50 to-white">
//           <DialogHeader>
//             <DialogTitle className="text-xl text-gray-800">Account Settings</DialogTitle>
//             <DialogDescription className="text-gray-600">
//               Manage your account preferences and security settings.
//             </DialogDescription>
//           </DialogHeader>
//           <div className="space-y-6 py-4">
//             <div className="flex items-center justify-between p-4 bg-white/80 rounded-lg">
//               <div>
//                 <h3 className="font-medium">Email Notifications</h3>
//                 <p className="text-sm text-gray-500">Receive important updates via email</p>
//               </div>
//               <Button variant={user.notificationsEnabled ? 'default' : 'outline'} size="sm">
//                 {user.notificationsEnabled ? 'Enabled' : 'Disabled'}
//               </Button>
//             </div>

//             <div className="flex items-center justify-between p-4 bg-white/80 rounded-lg">
//               <div>
//                 <h3 className="font-medium">Two-Factor Authentication</h3>
//                 <p className="text-sm text-gray-500">Add an extra layer of security</p>
//               </div>
//               <Button variant={user.twoFactorEnabled ? 'default' : 'outline'} size="sm">
//                 {user.twoFactorEnabled ? 'Enabled' : 'Disabled'}
//               </Button>
//             </div>

//             <div className="flex items-center justify-between p-4 bg-white/80 rounded-lg">
//               <div>
//                 <h3 className="font-medium">Payment Method</h3>
//                 <p className="text-sm text-gray-500">Update how you receive payments</p>
//               </div>
//               <Button variant="outline" size="sm">
//                 Change
//               </Button>
//             </div>
//           </div>
//           <div className="flex justify-end gap-4">
//             <Button 
//               variant="outline" 
//               className="border-gray-300 text-gray-600 hover:bg-gray-50"
//               onClick={() => setIsSettingsModalOpen(false)}
//             >
//               Close
//             </Button>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default AffiliateProfile;

// import { useParams } from 'react-router-dom';
// import { useEffect, useState } from 'react';
// import axios from 'axios';
// import { toast } from 'react-toastify';

// const AffiliateProfile = () => {
// const { id } = useParams();
// console.log("useParams id:", id);


//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

// useEffect(() => {
//   if (!id) {
//     console.log('No user ID provided');
//     setError('No user ID provided');
//     setLoading(false);
//     return;
//   }

//   const fetchUserData = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem('token');
//       console.log('Token:', token); // Log token

//       // Pass the ID as a query parameter to the API
//       const response = await axios.get(`http://localhost:3000/api/affiliate/profile/:id`, {
//   headers: {
//     Authorization: `Bearer ${token}`,
//   },
// });


//       console.log('API Response:', response); // Log full response

//       if (response.data?.success) {
//         console.log('User data:', response.data.profile);
//         setUser(response.data.profile); // Use the correct field from response
//       } else {
//         console.log('Error in response:', response.data?.message);
//         setError(response.data?.message || 'User not found');
//       }
//     } catch (err) {
//       console.error('Error fetching user:', err);
//       console.log('Error details:', {
//         message: err.message,
//         response: err.response,
//         status: err.response?.status,
//       });

//       setError(err.response?.data?.message || 'Failed to load user data');

//       if (err.response?.status === 401) {
//         toast.error('Session expired. Please login again.');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchUserData();
// }, [id]);


//   if (loading) return <div className="p-4">Loading profile...</div>;
//   if (error) return <div className="p-4 text-red-500">{error}</div>;
//   if (!user) return <div className="p-4">User not found</div>;

//   return (
//     <div className="p-6 max-w-4xl mx-auto">
//       <div className="bg-white rounded-lg shadow-md p-6">
//         <div className="flex items-center gap-4">
//           <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
//             {user.profilePhoto ? (
//               <img 
//                 src={`http://localhost:3000/uploads/${user.profilePhoto}`} 
//                 alt="Profile" 
//                 className="w-full h-full object-cover"
//               />
//             ) : (
//               <span className="text-2xl font-bold text-gray-600">
//                 {user.name?.charAt(0).toUpperCase() || 'U'}
//               </span>
//             )}
//           </div>
//           <div>
//             <h1 className="text-2xl font-bold">{user.name || 'Unknown User'}</h1>
//             <p className="text-gray-600">{user.email || 'No email provided'}</p>
//             <p className="text-sm text-gray-500">
//               User ID: {id} | Joined: {new Date(user.created_at).toLocaleDateString()}
//             </p>
//           </div>
//         </div>

//         <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <h2 className="font-semibold text-lg mb-2">Details</h2>
//             <p><span className="font-medium">Role:</span> {user.role || 'N/A'}</p>
//             <p><span className="font-medium">Status:</span> {user.status || 'Active'}</p>
//           </div>
//           <div className="bg-gray-50 p-4 rounded-lg">
//             <h2 className="font-semibold text-lg mb-2">Activity</h2>
//             <p>Last login: {user.last_login || 'Unknown'}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AffiliateProfile;
// AffiliateProfile.jsx
// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import axios from 'axios';

// const AffiliateProfile = () => {
//   const { id } = useParams();
//   // const [profile, setProfile] = useState([]);
//   const [profile, setProfile] = useState(null); // Initialize as null instead of array

//   const [error, setError] = useState("");
// console.log(id);

//   useEffect(() => {
//     if (!id) {
//       setError("No ID in URL.");
//       return;
//     }

//     const fetchProfile = async () => {
//       try {
//         const res = await axios.get(`http://localhost:3000/api/affiliate/profile/${id}`);
//         if (res.data.success) {
//           setProfile(res.data.profile);
//           console.log("✅ Profile loaded:", res.data.profile);
//         } else {
//           setError(res.data.error || "Profile not found.");
//         }
//       } catch (err) {
//         console.error("❌ Request failed:", err);
//         setError("API error: " + err.message);
//       }
//     };

//     fetchProfile();
//   }, [id]);

//   if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
//   // if (!profile) return <div>Loading...</div>;

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-2">Profile Details</h2>
//       <p><strong>ID:</strong> { id}</p>
//       <p><strong>Name:</strong> {profile.userName}</p>
//       <p><strong>Email:</strong> {profile.email}</p>
//       <p><strong>Referral Code:</strong> {profile.referal_code}</p>
//     </div>
//   );
// };

// export default AffiliateProfile;

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Copy, Edit, Lock, X, Settings, BarChart2, Users, DollarSign, Globe, CreditCard, Bell, Shield } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const AffiliateProfile = () => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(
          `http://localhost:3000/api/affiliate/user-profile/${id}`,

          {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
          }
        );

        console.log('Raw API response:', response.data); // Debug log

        // Handle different response structures
        const profileData = response.data.profile || response.data.user || response.data;

        if (profileData && (profileData.userName || profileData.email)) {
          setProfile({
            id: profileData.id,
            userName: profileData.userName,
            email: profileData.email,
            referal_code: profileData.referal_code,
            // Add mock data for the UI components
            affiliateCount: 12,
            totalEarnings: 1250,
            monthlyEarnings: 320,
            targetEarnings: 2000,
            joinedDate: '2024-12-15',
            status: 'Active',
            tier: 'Gold',
            website: 'https://johndoe.com',
            paymentMethod: 'PayPal',
            notificationsEnabled: true,
            twoFactorEnabled: false,
            performance: [
              { month: 'Jan', conversions: 45 },
              { month: 'Feb', conversions: 68 },
              { month: 'Mar', conversions: 72 },
              { month: 'Apr', conversions: 89 },
            ],
            recentReferrals: [
              { name: 'Sarah Smith', date: '2024-05-12', status: 'Active', earnings: 85 },
              { name: 'Mike Johnson', date: '2024-05-08', status: 'Pending', earnings: 0 },
              { name: 'Emma Wilson', date: '2024-04-28', status: 'Active', earnings: 120 },
            ]
          });
        } else {
          throw new Error('Profile data not found or incomplete');
        }

      } catch (err) {
        console.error("Error fetching profile:", err);
        setError(err.response?.data?.error || err.message);
        toast.error(err.response?.data?.error || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(`https:yourdomain.com/register?ref=${profile.referal_code}`);
    toast.success('Referral link copied to clipboard!');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (!profile) {
    return <div className="p-4">No profile data available</div>;
  }

  const earningsProgress = (profile.totalEarnings / profile.targetEarnings) * 100;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header with quick actions */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Affiliate Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={() => setIsSettingsModalOpen(true)}>
            <Settings className="w-4 h-4" />
          </Button>
          <Button variant="outline">
            <BarChart2 className="w-4 h-4 mr-2" />
            Analytics
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-gray-100/50">
          <TabsTrigger value="overview" className="data-[state=active]:bg-white">
            <Users className="w-4 h-4 mr-2" /> Overview
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:bg-white">
            <BarChart2 className="w-4 h-4 mr-2" /> Performance
          </TabsTrigger>
          <TabsTrigger value="referrals" className="data-[state=active]:bg-white">
            <Users className="w-4 h-4 mr-2" /> Referrals
          </TabsTrigger>
          <TabsTrigger value="earnings" className="data-[state=active]:bg-white">
            <DollarSign className="w-4 h-4 mr-2" /> Earnings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card className="shadow-sm bg-gradient-to-br from-blue-50/30 to-purple-50/30 border-0">
            <CardHeader className="flex flex-col items-center p-8">
              <div className="relative">
                <Avatar className="w-32 h-32 mb-4 shadow-md">
                  <AvatarFallback className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                    {profile.userName[0]}
                  </AvatarFallback>
                </Avatar>
                <Badge className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-600 text-white">
                  {profile.tier} Tier
                </Badge>
              </div>
              <CardTitle className="text-2xl font-bold text-gray-800">{profile.userName}</CardTitle>
              <p className="text-sm text-gray-600">{profile.email}</p>
              <div className="mt-2 px-4 py-1 bg-green-100/80 text-green-800 text-xs font-medium rounded-full backdrop-blur-sm">
                {profile.status}
              </div>
            </CardHeader>

            <CardContent className="grid gap-6 p-8 pt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label className="block text-sm font-medium mb-2 text-gray-600">
                    Referral Code
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input disabled value={profile.referal_code} className="bg-white/80 font-mono" />
                    <Button
                      variant={isCopied ? 'default' : 'outline'}
                      size="icon"
                      onClick={handleCopyReferral}
                      className={isCopied ? 'bg-green-500 hover:bg-green-600' : 'border-gray-300'}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="block text-sm font-medium mb-2 text-gray-600">
                    Website URL
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input disabled value={profile.website} className="bg-white/80" />
                    <Button variant="outline" size="icon" className="border-gray-300">
                      <Globe className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="block text-sm font-medium mb-2 text-gray-600">
                    Payment Method
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input disabled value={profile.paymentMethod} className="bg-white/80" />
                    <Button variant="outline" size="icon" className="border-gray-300">
                      <CreditCard className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                <Card className="bg-white/80 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-600">Affiliates</h3>
                      <Users className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-2xl font-bold mt-2">{profile.affiliateCount}</p>
                    <p className="text-xs text-green-600 mt-1">+2 this month</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/80 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-600">Total Earnings</h3>
                      <DollarSign className="w-5 h-5 text-purple-500" />
                    </div>
                    <p className="text-2xl font-bold mt-2">${profile.totalEarnings.toLocaleString()}</p>
                    <p className="text-xs text-green-600 mt-1">+${profile.monthlyEarnings} this month</p>
                  </CardContent>
                </Card>

                <Card className="bg-white/80 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-600">Target Progress</h3>
                      <span className="text-xs font-medium">{Math.round(earningsProgress)}%</span>
                    </div>
                    <Progress value={earningsProgress} className="h-2 mt-3" />
                    <p className="text-xs text-gray-500 mt-2">${profile.totalEarnings} of ${profile.targetEarnings}</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center">
                <Button
                  variant="outline"
                  className="flex items-center gap-2 border-blue-500 text-blue-600 hover:bg-blue-50"
                  onClick={() => setIsEditModalOpen(true)}
                >
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </Button>
                <Button
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                  onClick={() => setIsPasswordModalOpen(true)}
                >
                  <Lock className="w-4 h-4" />
                  Change Password
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <Card className="p-6 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Performance chart would display here</p>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                {profile.performance.map((item) => (
                  <Card key={item.month} className="p-4 text-center">
                    <h3 className="text-sm font-medium text-gray-600">{item.month}</h3>
                    <p className="text-xl font-bold mt-1 text-blue-600">{item.conversions}</p>
                    <p className="text-xs text-gray-500">conversions</p>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="referrals">
          <Card className="p-6 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Recent Referrals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {profile.recentReferrals.map((referral, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border-b border-gray-100 last:border-0">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          {referral.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{referral.name}</p>
                        <p className="text-xs text-gray-500">{referral.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={referral.status === 'Active' ? 'default' : 'secondary'}>
                        {referral.status}
                      </Badge>
                      {referral.earnings > 0 && (
                        <p className="font-medium text-green-600">${referral.earnings}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-center pt-4">
              <Button variant="outline">View All Referrals</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="earnings">
          <Card className="p-6 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Earnings Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Earnings chart would display here</p>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4">
                  <h3 className="text-sm font-medium text-gray-600">Total Earnings</h3>
                  <p className="text-2xl font-bold mt-1">${profile.totalEarnings.toLocaleString()}</p>
                </Card>
                <Card className="p-4">
                  <h3 className="text-sm font-medium text-gray-600">This Month</h3>
                  <p className="text-2xl font-bold mt-1">${profile.monthlyEarnings}</p>
                </Card>
                <Card className="p-4">
                  <h3 className="text-sm font-medium text-gray-600">Next Payout</h3>
                  <p className="text-2xl font-bold mt-1">${Math.round(profile.monthlyEarnings * 0.8)}</p>
                  <p className="text-xs text-gray-500 mt-1">Estimated after fees</p>
                </Card>
              </div>
            </CardContent>
            <CardFooter className="flex justify-center pt-4">
              <Button>Request Payout</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Profile Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-[600px] bg-gradient-to-b from-blue-50/50 to-white">
          <DialogHeader>
            <DialogTitle className="text-xl text-gray-800">Edit Profile</DialogTitle>
            <DialogDescription className="text-gray-600">
              Update your profile information. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right text-gray-600">
                Name
              </Label>
              <Input id="name" defaultValue={profile.userName} className="col-span-3 bg-white/80" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right text-gray-600">
                Email
              </Label>
              <Input id="email" defaultValue={profile.email} className="col-span-3 bg-white/80" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="website" className="text-right text-gray-600">
                Website
              </Label>
              <Input id="website" defaultValue={profile.website} className="col-span-3 bg-white/80" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="photo" className="text-right text-gray-600">
                Profile Photo
              </Label>
              <Input id="photo" type="file" className="col-span-3 bg-white/80" />
            </div>
          </div>
          <div className="flex justify-end gap-4">
            <Button
              variant="outline"
              className="border-gray-300 text-gray-600 hover:bg-gray-50"
              onClick={() => setIsEditModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              onClick={() => {
                setIsEditModalOpen(false);
                toast.success('Profile updated successfully!');
              }}
            >
              Save changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Change Password Modal */}
      <Dialog open={isPasswordModalOpen} onOpenChange={setIsPasswordModalOpen}>
        <DialogContent className="sm:max-w-[600px] bg-gradient-to-b from-blue-50/50 to-white">
          <DialogHeader>
            <DialogTitle className="text-xl text-gray-800">Change Password</DialogTitle>
            <DialogDescription className="text-gray-600">
              Enter your current and new password to update your credentials.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="current" className="text-right text-gray-600">
                Current Password
              </Label>
              <Input
                id="current"
                type="password"
                className="col-span-3 bg-white/80"
                placeholder="Enter current password"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="new" className="text-right text-gray-600">
                New Password
              </Label>
              <Input
                id="new"
                type="password"
                className="col-span-3 bg-white/80"
                placeholder="Enter new password"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="confirm" className="text-right text-gray-600">
                Confirm Password
              </Label>
              <Input
                id="confirm"
                type="password"
                className="col-span-3 bg-white/80"
                placeholder="Confirm new password"
              />
            </div>
          </div>
          <div className="flex justify-end gap-4">
            <Button
              variant="outline"
              className="border-gray-300 text-gray-600 hover:bg-gray-50"
              onClick={() => setIsPasswordModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              onClick={() => {
                setIsPasswordModalOpen(false);
                toast.success('Password changed successfully!');
              }}
            >
              Update Password
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Settings Modal */}
      <Dialog open={isSettingsModalOpen} onOpenChange={setIsSettingsModalOpen}>
        <DialogContent className="sm:max-w-[600px] bg-gradient-to-b from-blue-50/50 to-white">
          <DialogHeader>
            <DialogTitle className="text-xl text-gray-800">Account Settings</DialogTitle>
            <DialogDescription className="text-gray-600">
              Manage your account preferences and security settings.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="flex items-center justify-between p-4 bg-white/80 rounded-lg">
              <div>
                <h3 className="font-medium">Email Notifications</h3>
                <p className="text-sm text-gray-500">Receive important updates via email</p>
              </div>
              <Button variant={profile.notificationsEnabled ? 'default' : 'outline'} size="sm">
                {profile.notificationsEnabled ? 'Enabled' : 'Disabled'}
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/80 rounded-lg">
              <div>
                <h3 className="font-medium">Two-Factor Authentication</h3>
                <p className="text-sm text-gray-500">Add an extra layer of security</p>
              </div>
              <Button variant={profile.twoFactorEnabled ? 'default' : 'outline'} size="sm">
                {profile.twoFactorEnabled ? 'Enabled' : 'Disabled'}
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/80 rounded-lg">
              <div>
                <h3 className="font-medium">Payment Method</h3>
                <p className="text-sm text-gray-500">Update how you receive payments</p>
              </div>
              <Button variant="outline" size="sm">
                Change
              </Button>
            </div>
          </div>
          <div className="flex justify-end gap-4">
            <Button
              variant="outline"
              className="border-gray-300 text-gray-600 hover:bg-gray-50"
              onClick={() => setIsSettingsModalOpen(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AffiliateProfile;
