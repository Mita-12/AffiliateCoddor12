/ import { useState } from 'react';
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


// const SupportPage = () => {
//   const [activeTab, setActiveTab] = useState('item-details');
//   const [supportExtended, setSupportExtended] = useState(false);
//   const navigate = useNavigate(); 

//   const renderTabContent = () => {
//     switch (activeTab) {
//     case 'item-details':
//       return (
//         <div className="p-4 sm:p-6 rounded-lg shadow-sm bg-white">
//           <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Item Details</h2>
          
//           {/* Hero Image */}
//           <div className="mb-4 sm:mb-6">
           
//            <Carousel>
//   <CarouselContent>
//     <CarouselItem> <img src=" https://images.pexels.com/photos/4385547/pexels-photo-4385547.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" /></CarouselItem>
//     <CarouselItem> <img src="https://images.pexels.com/photos/6804595/pexels-photo-6804595.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="" /> </CarouselItem>
//     <CarouselItem> <img src="https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" /></CarouselItem>
//   </CarouselContent>
//   {/* <CarouselPrevious size={10} />
//   <CarouselNext  size={10} /> */}
// </Carousel>

//             <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-3 sm:mt-4">
//               <Button onClick={()=> navigate('/livepreview')} className="bg-sky-500 text-white px-4 sm:px-6 py-1 sm:py-2 rounded-md hover:bg-sky-600 transition-transform hover:scale-105 text-sm sm:text-base">
//                 Live Preview
//               </Button>
//               <Button className="bg-[#087096] text-white px-4 sm:px-6 py-1 sm:py-2 rounded-md hover:bg-[#065a7a] transition-transform hover:scale-105 text-sm sm:text-base">
//                 Screenshots
//               </Button>
//                <Button onClick={()=> navigate('/livepreview')} className="bg-sky-500 text-white px-4 sm:px-6 py-1 sm:py-2 rounded-md hover:bg-sky-600 transition-transform hover:scale-105 text-sm sm:text-base">
//                 Video Preview
//               </Button>
//             </div>
//           </div>

//           {/* Description */}
//           <div className="mb-6 sm:mb-8">
//             <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">About TrustBob</h3>
//             <div className="space-y-3 sm:space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base">
//               <p>
//                 TrustBob is a powerful and modern business review platform that lets users discover, review, and rate businesses with ease. Built with performance and scalability in mind, TrustBob offers everything you need to launch your own business review website.
//               </p>
//               <p>
//                 Whether you're building a local directory, a global brand review site, or a SaaS-based solution, TrustBob provides all the essential tools—advanced review system, user profiles, business verification, categories, and more. With a clean interface and responsive design, it delivers a seamless experience on any device.
//               </p>
//             </div>
//           </div>

//           {/* Demo Access */}
//           <div className="mb-8 sm:mb-10">
           
            
            

//             {/* Screenshots Gallery */}
//             <div className="mb-8 sm:mb-10">
//               <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Platform Screenshots</h3>
//               <div className="grid grid-cols-1 gap-3 sm:gap-4">
//                 {[
//                   "https://camo.envatousercontent.com/d0769766077ba79e324b8c24d51d63aa52557803/68747470733a2f2f63646e2e7669726f6e6565722e636f6d2f7472757374626f622f347578776549667650452e6a7067",
//                   "https://camo.envatousercontent.com/4ba745e24e7679a43522aee7849c873960ad6573/68747470733a2f2f63646e2e7669726f6e6565722e636f6d2f7472757374626f622f5838335771744775547a2e6a7067",
//                   "https://camo.envatousercontent.com/b8e61286a57c1da480f461115326cc0dcc0ef6ef/68747470733a2f2f63646e2e7669726f6e6565722e636f6d2f7472757374626f622f76386e5a794e533463422e6a7067",
//                   "https://camo.envatousercontent.com/198e43269fcb04554feba7d6e3a6df12e8ab795a/68747470733a2f2f63646e2e7669726f6e6565722e636f6d2f7472757374626f622f626c6a3053554950736b2e6a7067",
//                   "https://camo.envatousercontent.com/a584000763678fa0d45ccdb5927e6630dce5bcf6/68747470733a2f2f63646e2e7669726f6e6565722e636f6d2f7472757374626f622f44563066397a423765792e6a7067"
//                 ].map((img, index) => (
//                   <div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow">
//                     <img 
//                       src={img} 
//                       alt={`TrustBob Screenshot ${index + 1}`} 
//                       className="w-full h-auto object-cover hover:scale-105 transition-transform cursor-zoom-in"
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Features Section */}
//           <div>
//             <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 pb-2 border-b">Top Features</h3>
//             <div className="grid grid-cols-1 gap-4 sm:gap-6">
//               {[
//                 "Advanced Review System",
//                 "Business Verification",
//                 "User Profiles",
//                 "Multi-category Support",
//                 "Responsive Design",
//                 "Powerful Admin Dashboard",
//                 "SEO Optimization",
//                 "Analytics Integration"
//               ].map((feature, index) => (
//                 <div key={index} className="flex items-start">
//                   <span className="text-green-500 mr-2">✓</span>
//                   <ul className="text-gray-700 text-sm sm:text-base">{feature}</ul>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Requirements */}
//           <div className='mt-8 sm:mt-10 gap-3'>
//             <h2 className='font-bold text-2xl sm:text-[30px]'>Requirements</h2>
//             <hr className='my-2 sm:my-3'/>
              
//             <div className='mt-3 sm:mt-5'>
//               <h5 className='font-semibold text-blue-400 text-lg'>Server Requirements</h5>
//               <ul className="list-disc pl-5 space-y-1 mt-2 text-sm sm:text-base">
//                 <li>PHP 8.2x</li>
//                 <li>Operating System: Linux or Windows</li>
//                 <li>Shared, VPS or Dedicated Server</li>
//                 <li>MySql: 5.7+</li>
//               </ul>
//             </div>
            
//             <div className='mt-3 sm:mt-5'>
//               <h3 className='font-semibold text-blue-400 text-lg'>Required Upgrades</h3>
//               <ul className="list-disc pl-5 space-y-1 mt-2 text-sm sm:text-base">
//                 <li>PHP 8.2x</li>
//                 <li>Operating System: Linux or Windows</li>
//                 <li>Shared, VPS or Dedicated Server</li>
//                 <li>MySql: 5.7+</li>
//               </ul>
//             </div>
            
//             <div className='mt-3 sm:mt-5'>
//               <h3 className='font-semibold text-blue-400 text-lg'>PHP Extensions</h3>
//               <ul className="list-disc pl-5 space-y-1 mt-2 text-sm sm:text-base">
//                 <li>PHP 8.2x</li>
//                 <li>Operating System: Linux or Windows</li>
//                 <li>Shared, VPS or Dedicated Server</li>
//                 <li>MySql: 5.7+</li>
//                 <li>PHP 8.2x</li>
//                 <li>Operating System: Linux or Windows</li>
//                 <li>Shared, VPS or Dedicated Server</li>
//                 <li>MySql: 5.7+</li>
//               </ul>
//             </div>
//           </div>

//           {/* NEWS AND Updates */}
//           <div className='mt-8 sm:mt-10'>
//             <h1 className='text-lg sm:text-[20px]'>News And Updates</h1>
//             <hr className='my-2 sm:my-3'/>
//             <a href="www.telegram.com">
//               <img className='mt-3 sm:mt-5' src="https://camo.envatousercontent.com/32360313b49a6ec98212ff8feb74c6db8d8341ad/68747470733a2f2f63646e2e7669726f6e6565722e636f6d2f7368617265642f5673595a334e717459692e706e67" alt="" />
//             </a>
//           </div>

//           <div className="mb-8 sm:mb-10">
//             <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 pb-2 border-b">Demo and Documentation</h3>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
//               {/* User Panel */}
//               <div className="border border-gray-200 rounded-lg p-4 sm:p-5 bg-gray-50">
//                 <h4 className="font-medium text-blue-600 mb-2 sm:mb-3 text-base sm:text-lg flex items-center">
//                   <span className="mr-2">👤</span>
//                   User Panel Access
//                 </h4>
//                 <div className="space-y-2 sm:space-y-3">
//                   <div className="flex flex-col sm:flex-row items-start">
//                     <span className="text-gray-600 w-20">URL:</span>
//                     <div>
//                       <a href="https://trustbob.net/login" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center text-sm sm:text-base">
//                         https://trustbob.net/login <span className="ml-1">↗</span>
//                       </a>
//                     </div>
//                   </div>
//                   <div className="flex flex-col sm:flex-row items-start">
//                     <span className="text-gray-600 w-20">Email:</span>
//                     <div className="flex items-center">
//                       <span className="font-mono bg-gray-100 px-2 sm:px-3 py-1 rounded text-gray-800 text-xs sm:text-sm">user@vironeer.com</span>
//                       <button onClick={() => {
//                         navigator.clipboard.writeText('user@vironeer.com');
//                         alert('Email copied to clipboard!');
//                       }} className="ml-2 text-gray-500 hover:text-blue-600">
//                         ⎘
//                       </button>
//                     </div>
//                   </div>
//                   <div className="flex flex-col sm:flex-row items-start">
//                     <span className="text-gray-600 w-20">Password:</span>
//                     <div className="flex items-center">
//                       <span className="font-mono bg-gray-100 px-2 sm:px-3 py-1 rounded text-gray-800 text-xs sm:text-sm">User1234</span>
//                       <button onClick={() => {
//                         navigator.clipboard.writeText('User1234');
//                         alert('Password copied to clipboard!');
//                       }} className="ml-2 text-gray-500 hover:text-blue-600">
//                         ⎘
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Admin Panel */}
//               <div className="border border-gray-200 rounded-lg p-4 sm:p-5 bg-gray-50">
//                 <h4 className="font-medium text-blue-600 mb-2 sm:mb-3 text-base sm:text-lg flex items-center">
//                   <span className="mr-2">🔑</span>
//                   Admin Panel Access
//                 </h4>
//                 <div className="space-y-2 sm:space-y-3">
//                   <div className="flex flex-col sm:flex-row">
//                     <span className="text-gray-600 w-20">URL:</span>
//                     <div>
//                       <a href="https://trustbob.net/admin" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center text-sm sm:text-base">
//                         https://trustbob.net/admin <span className="ml-1">↗</span>
//                       </a>
//                     </div>
//                   </div>
//                   <div className="flex flex-col sm:flex-row">
//                     <span className="text-gray-600 w-20">Email:</span>
//                     <div className="flex items-center">
//                       <span className="font-mono bg-gray-100 px-2 sm:px-3 py-1 rounded text-gray-800 text-xs sm:text-sm">admin@vironeer.com</span>
//                       <button onClick={() => {
//                         navigator.clipboard.writeText('admin@vironeer.com');
//                         alert('Email copied to clipboard!');
//                       }} className="ml-2 text-gray-500 hover:text-blue-600">
//                         ⎘
//                       </button>
//                     </div>
//                   </div>
//                   <div className="flex flex-col sm:flex-row items-start">
//                     <span className="text-gray-600 w-20">Password:</span>
//                     <div className="flex items-center">
//                       <span className="font-mono bg-gray-100 px-2 sm:px-3 py-1 rounded text-gray-800 text-xs sm:text-sm">Admin1234</span>
//                       <button onClick={() => {
//                         navigator.clipboard.writeText('Admin1234');
//                         alert('Password copied to clipboard!');
//                       }} className="ml-2 text-gray-500 hover:text-blue-600">
//                         ⎘
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

         
//           </div>

//           {/* channel logs */}
//           <div className='mt-6 sm:mt-9'>
//             <h2 className='text-xl sm:text-[30px]'>ChangeLogs</h2>
//             <hr className='my-2 sm:my-3'/>
//             <div className="bg-white p-4 sm:p-6 rounded-lg">
//               <h1 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Version 1.1</h1>
              
//               <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
//                 <p className="text-green-600 font-medium text-sm sm:text-base">[NEW] Added option to change a business's main category from the business panel</p>
//                 <p className="text-green-600 font-medium text-sm sm:text-base">[NEW] Users can now add a business if it does not already exist</p>
//                 <p className="text-green-600 font-medium text-sm sm:text-base">[NEW] Businesses can now claim their profiles</p>
//                 <p className="text-green-600 font-medium text-sm sm:text-base">[NEW] Added badges to distinguish between claimed and unclaimed business profiles</p>
//                 <p className="text-green-600 font-medium text-sm sm:text-base">[NEW] Admins can now manually add individual businesses</p>
//                 <p className="text-green-600 font-medium text-sm sm:text-base">[NEW] Admin bulk business upload feature implemented</p>
//                 <p className="text-green-600 font-medium text-sm sm:text-base">[NEW] Admin can now edit business details directly from the dashboard</p>
//                 <p className="text-green-600 font-medium text-sm sm:text-base">[NEW] Admin option to enable or disable adding non-existent business</p>
//                 <p className="text-green-600 font-medium text-sm sm:text-base">[NEW] Admin notification when a new business is claimed</p>
                
//                 <p className="text-blue-600 font-medium text-sm sm:text-base">[UPDATED] Admin business settings section has been updated</p>
//                 <p className="text-blue-600 font-medium text-sm sm:text-base">[UPDATED] Admin user settings section has been updated</p>
                
//                 <p className="text-red-600 font-medium text-sm sm:text-base">[FIXED] Resolved issue with business domain verification</p>
//                 <p className="text-red-600 font-medium text-sm sm:text-base">[FIXED] Resolved 500 error occurring after installation</p>
//                 <p className="text-red-600 font-medium text-sm sm:text-base">[FIXED] Fixed issue with "Submit a Review" button for guest users</p>
//                 <p className="text-red-600 font-medium text-sm sm:text-base">[FIXED] Installation license validation issue addressed</p>
//                 <p className="text-red-600 font-medium text-sm sm:text-base">[FIXED] Cron job key generation problem resolved</p>
//                 <p className="text-red-600 font-medium text-sm sm:text-base">[FIXED] Cron job execution issue fixed</p>
//               </div>

//               <h1 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Version 1.0</h1>
//               <p className="text-gray-600 text-sm sm:text-base">- Initial Release</p>
//             </div>
//           </div>

//           {/* more items from Author */}
//           <div>
//             <div className='mt-4 sm:mt-6'>
//               <h2 className='mb-3 sm:mb-5 font-semibold text-lg sm:text-[20px]'>More items by Vironeer:</h2>
//               <div className='grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4'>
//                 <Button className="p-1 sm:p-2"> <img src="https://s3.envato.com/files/636287256/trustbob-ai-review-writer-thumbnail.png" alt="" className="w-full h-auto"/></Button>
//                 <Button className="p-1 sm:p-2"> <img src="https://s3.envato.com/files/635141373/trustbob-ai-reviewer-thumbnail.png" alt="" className="w-full h-auto"/></Button>
//                 <Button className="p-1 sm:p-2"> <img src="https://s3.envato.com/files/557118912/Multi-Currency-Codebob.png" alt="" className="w-full h-auto"/> </Button>
//                 <Button className="p-1 sm:p-2"> <img src="https://s3.envato.com/files/555536756/Multi-Currency-80x80.png" alt="" className="w-full h-auto"/></Button>
//               </div>
//             </div>
//           </div>
          
//           <div className="text-blue-800 mt-8 sm:mt-20 text-sm sm:text-base">
//             <a href="">view more from author</a>
//           </div>
//         </div>
//       );
      
//     case 'reviews':
//       return (
//         <div className="p-4 sm:p-6 bg-white rounded-lg shadow-sm">
//           <h1 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">9 Reviews</h1>
          
//           <div className="space-y-4 sm:space-y-6">
//             {/* Review 1 */}
//             <div className="shadow-md p-3 pb-4">
//               <div className="flex items-center mb-1">
//                 <span className="text-yellow-400 text-base sm:text-lg">★★★★☆</span>
//                 <span className="ml-2 text-gray-600 text-sm sm:text-base">for Code Quality</span>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by CodeReviewenLLC 3 days ago</p>
//               <p className="text-gray-700 text-sm sm:text-base">Great script and active developer.</p>
//             </div>

//             {/* Review 2 */}
//             <div className="shadow-md p-3 pb-4">
//               <div className="flex items-center mb-1">
//                 <span className="text-yellow-400 text-base sm:text-lg">★★★★☆</span>
//                 <span className="ml-2 text-gray-600 text-sm sm:text-base">for Other</span>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by adswebmarket 7 days ago</p>
//             </div>

//             {/* Review 3 */}
//             <div className="shadow-md p-3 pb-4">
//               <div className="flex items-center mb-1">
//                 <span className="text-yellow-400 text-base sm:text-lg">★★★★☆</span>
//                 <span className="ml-2 text-gray-600 text-sm sm:text-base">for Customer Support</span>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by dunguyenn 28 days ago</p>
//               <p className="text-gray-700 text-sm sm:text-base">Thank you for the best support!<br />Du</p>
//             </div>

//             {/* Review 4 */}
//             <div className="shadow-md p-3 pb-4">
//               <div className="flex items-center mb-1">
//                 <span className="text-yellow-400 text-base sm:text-lg">★★★★☆</span>
//                 <span className="ml-2 text-gray-600 text-sm sm:text-base">for Design Quality</span>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by My-Beats 29 days ago</p>
//             </div>

//             {/* Review 5 */}
//             <div className="shadow-md p-3 pb-4">
//               <div className="flex items-center mb-1">
//                 <span className="text-yellow-400 text-base sm:text-lg">★★★★☆</span>
//                 <span className="ml-2 text-gray-600 text-sm sm:text-base">for Other</span>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by ConnGroupAG 1 month ago</p>
//               <p className="text-gray-700 text-sm sm:text-base">Very good script. The team very fast helping!</p>
//             </div>

//             {/* Review 6 */}
//             <div className="shadow-md p-3 pb-4">
//               <div className="flex items-center mb-1">
//                 <span className="text-yellow-400 text-base sm:text-lg">★★★★☆</span>
//                 <span className="ml-2 text-gray-600 text-sm sm:text-base">for Customer Support</span>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by Amirshahzadhope 1 month ago</p>
//               <p className="text-gray-700 text-sm sm:text-base">
//                 It's nothing short of a game-changer! From start to finish, the platform has exceeded my expectations in every way. It's a powerful tool that not only simplifies trust verification but also ensures that every transaction, partnership, and interaction is transparent and secure.
//               </p>
//             </div>
//           </div>
//         </div>
//       );
     
//     case 'comments':
//       return (
//         <div className="p-4 sm:p-6 bg-white rounded-lg shadow-sm">
//           <h1 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Comments</h1>
          
//           <div className="space-y-4 sm:space-y-6">
//             {/* Comment 1 */}
//             <div className="shadow-md p-3 pb-4">
//               <div className="flex items-center mb-1">
//                 <span className="w-8 h-8 sm:w-10 sm:h-10"> <img className='h-full rounded-full' src="https://s3.envato.com/files/466902089/vironeer-profile.png" alt="" /> </span>
//                 <span className="ml-2 text-gray-600 text-sm sm:text-base">Ashirbad</span>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by CodeReviewenLLC</p>
//               <p className="text-xs sm:text-sm text-blue-700 mb-2 sm:mb-4">3 days ago</p>
//               <p className="text-gray-700 text-sm sm:text-base">Hi there—quick question: Does the script already generate SEO-friendly, location-based pages (e.g. "best dentist in Germany", "best dentist in Berlin" "best auto repair shop near me"?)? If not, how difficult would it be to add that? Thanks!</p>
//             </div>

//             {/* Comment 2 */}
//             <div className="shadow-md p-3 pb-4">
//               <div className="flex items-center mb-1">
//                 <span className="w-8 h-8 sm:w-10 sm:h-10"> <img className='h-full rounded-full' src="https://public-assets.envato-static.com/assets/common/icons-buttons/default-user-569c91e7c33c00089a6b1f4bac12d4b00b0d1c3ef76165969f81e77017c89d62.jpg" alt="" /> </span>
//                 <span className="ml-2 text-gray-600 text-sm sm:text-base">Dibya</span>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by CodeReviewenLLC</p>
//               <p className="text-xs sm:text-sm text-blue-700 mb-2 sm:mb-4">3 days ago</p>
//               <p className="text-gray-700 text-sm sm:text-base">Those titles should be written by you in a blog post and include businesses there. The script cannot do that by itself. We have titles by categories which you can edit from the admin panel</p>
//             </div>

//             {/* Comment 3 */}
//             <div className="shadow-md p-3 pb-4">
//               <div className="flex items-center mb-1">
//                 <span className="w-8 h-8 sm:w-10 sm:h-10"> <img className='h-full rounded-full' src="https://s3.envato.com/files/466902089/vironeer-profile.png" alt="" /> </span>
//                 <span className="ml-2 text-gray-600 text-sm sm:text-base">Ashirbad</span>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by CodeReviewenLLC</p>
//               <p className="text-xs sm:text-sm text-blue-700 mb-2 sm:mb-4">3 days ago</p>
//               <p className="text-gray-700 text-sm sm:text-base">Hi there—quick question: Does the script already generate SEO-friendly, location-based pages (e.g. "best dentist in Germany", "best dentist in Berlin" "best auto repair shop near me"?)? If not, how difficult would it be to add that? Thanks!</p>
//             </div>

//             {/* Comment 4 */}
//             <div className="shadow-md p-3 pb-4">
//               <div className="flex items-center mb-1">
//                 <span className="w-8 h-8 sm:w-10 sm:h-10"> <img className='h-full rounded-full' src="https://public-assets.envato-static.com/assets/common/icons-buttons/default-user-569c91e7c33c00089a6b1f4bac12d4b00b0d1c3ef76165969f81e77017c89d62.jpg" alt="" /> </span>
//                 <span className="ml-2 text-gray-600 text-sm sm:text-base">Dibya</span>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-1 sm:mb-2">by CodeReviewenLLC</p>
//               <p className="text-xs sm:text-sm text-blue-700 mb-2 sm:mb-4">3 days ago</p>
//               <p className="text-gray-700 text-sm sm:text-base">Those titles should be written by you in a blog post and include businesses there. The script cannot do that by itself. We have titles by categories which you can edit from the admin panel</p>
//             </div>
//           </div>
//         </div>
//       );
      
//     case 'support':
//       return (
//         <>
//           <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-4 sm:mb-6">
//             <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Vironeer supports this item</h2>
//             <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">
//               This author's response time can be up to 1 business day.
//             </p>
            
//             <button className="px-3 sm:px-4 py-1 sm:py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm sm:text-base mb-4 sm:mb-6">
//               Contact the author
//             </button>
            
//             <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">
//               This author will respond to buyers' questions and provides limited support through their own support system.
//             </p>
            
//             <h3 className="font-bold mb-2 text-sm sm:text-base">Item support includes:</h3>
//             <ul className="space-y-2 text-gray-600 text-sm sm:text-base">
//               <li className="flex items-start">
//                 <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                 </svg>
//                 <span>Availability of the author to answer questions</span>
//               </li>
//               <li className="flex items-start">
//                 <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                 </svg>
//                 <span>Answering technical questions about item's features</span>
//               </li>
//               <li className="flex items-start">
//                 <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                 </svg>
//                 <span>Assistance with reported issues and bugs</span>
//               </li>
//             </ul>
//           </div>
          
//           <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
//             <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Item support does not include:</h2>
//             <ul className="space-y-2 text-gray-600 text-sm sm:text-base">
//               <li className="flex items-start">
//                 <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//                 <span>Customization services</span>
//               </li>
//               <li className="flex items-start">
//                 <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//                 <span>Installation services</span>
//               </li>
//               <li className="flex items-start">
//                 <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//                 <span>Support for third-party plugins or integrations</span>
//               </li>
//             </ul>
//           </div>
//         </>
//       );
//     default:
//       return null;
//     }
//   };

//   return (
//     <>  
//       <Navbar />
//       <div className="max-w-full lg:max-w-[90%] xl:max-w-[80%] mt-[100px] sm:mt-[120px] md:mt-[140px] lg:mt-[160px] mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8">
//         {/* Header Section */}
//         <div className="mb-6 sm:mb-8">
//           <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-[#454545] font-mono">
//             Support for TrustBob - Business Review And Rating Platform (SAAS)
//           </h1>
//           <div className="flex flex-wrap items-center text-gray-600 text-xs sm:text-sm gap-2 sm:gap-3 mb-3 sm:mb-4">
//             <span className='text-blue-600 cursor-pointer' onClick={()=> navigate('/author')}>By Vironeer</span>
//             <span className='text-red-800 font-semibold flex items-center'> <ShoppingCart className='w-3 h-3 sm:w-4 sm:h-4 mr-1' /> 72 sales</span>
//             <span className="text-green-600 font-semibold flex items-center"> <CircleCheckBig className='w-3 h-3 sm:w-4 sm:h-4 mr-1' /> Recently Updated</span>
//           </div>
          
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
//               Reviews ★★★★ 5.00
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
//           <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 h-fit lg:sticky lg:top-4 order-first lg:order-last">
//             <div className="mb-4">
//               <div className="flex justify-between items-center mb-2">
//                 <h3 className="font-bold text-sm sm:text-base">Regular License</h3>
//                 <button className="text-gray-500 hover:text-gray-700">
//                   <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                   </svg>
//                 </button>
//               </div>
//               <div className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">$49</div>
              
//               <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
//                 <li className="flex items-start">
//                   <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                   </svg>
//                   <span>Quality checked by Envato</span>
//                 </li>
//                 <li className="flex items-start">
//                   <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                   </svg>
//                   <span>Future updates</span>
//                 </li>
//                 <li className="flex items-start">
//                   <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mt-0.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                   </svg>
//                   <span>6 months support from Vironeer ●</span>
//                 </li>
//               </ul>
              
//               <div className="mb-4 sm:mb-6">
//                 <label className="flex items-center cursor-pointer text-xs sm:text-sm">
//                   <input 
//                     type="checkbox" 
//                     className="form-checkbox h-4 w-4 sm:h-5 sm:w-5 text-blue-600 rounded"
//                     checked={supportExtended}
//                     onChange={() => setSupportExtended(!supportExtended)}
//                   />
//                   <span className="ml-2">Extend support to 12 months</span>
//                   <span className="ml-auto font-bold">$16.50</span>
//                 </label>
//                 <div className="text-xs sm:text-sm text-gray-500 mt-1 line-through">$38.50</div>
//               </div>
              
//               <button className="w-full py-2 sm:py-3 bg-[#087096] text-white font-bold rounded-md hover:bg-blue-700 mb-3 sm:mb-4 text-sm sm:text-base">
//                 Add to Cart
//               </button>
              
//               <p className="text-xs text-gray-500 text-center">
//                 Price is in US dollars and excludes tax and handling fees
//               </p>
//             </div>
//             <div className='container p-2 bg-gray-100 '>
//               <h2 className='text-center font-bold'>Spark_Themes</h2>
//              <img src="https://s3.envato.com/files/346709185/Capture.PNG" alt="" />
//           <div className='ml-20 flex '>
//              <img className=' h-8 w-10' src="https://public-assets.envato-static.com/assets/badges/veteran_level_4-s-7bfe1192660f500f32b08e2c3969ccee8ff13af0208315ba04961698502cc74d.svg" alt="" /> 

//              <img className='h-8 w-10' src=" https://public-assets.envato-static.com/assets/badges/author_level_2-s-b0cab86131020fdb9e5bd0c8bb087608eb360782783503e5599ab2562c1e19a6.svg" alt="" />

//              <img   className='h-8 w-10' src=" https://public-assets.envato-static.com/assets/badges/exclusive-s-ece00f12ba6563867b7ba5274540c7333ba6688400220b3bf1d2bb9b338d65f8.svg" alt="" />
//           </div>
            
//              <Button onClick={()=> navigate("/author")} className={"text-center mt-5 mb-2   rounded-xl p-2 ml-20 cursor-pointer bg-gray-200"}>View Portfolio</Button>
//             </div>
//             {/* Right Column - Pricing (Static) */}
// <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 h-fit lg:sticky lg:top-4 order-first lg:order-last">
//   {/* Existing pricing content... */}
  
//   {/* Add this new section at the bottom of the right column */}
//   <div className="mt-8 pt-6 border-t flex flex-col border-gray-200">
//     <div className="text-sm text-gray-700 space-y-3">
//       <h2 className="font-bold text-base">Sparks_themes</h2>
      
//       <div>
//         <p className="font-medium">Last Update</p>
//         <p className='text-blue-600'>4 June 2025</p>
//       </div>
      
//       <div>
//         <p className="font-medium">High Resolution</p>
//         <p className='text-blue-600'>Yes</p>
//       </div>
      
//       <div>
//         <p className="font-medium">Compatible Browsers</p>
//         <p className='text-blue-600'>IE11, Firefox, Safari, Opera, Chrome, Edge</p>
//       </div>
      
//       <div>
//         <p className="font-medium">Files Included</p>
//         <p className='text-blue-600'>JavaScript JS, HTML, CSS</p>
//       </div>
      
//       <div  className='flex'>
//         <p className="font-medium">Software <br /> Version</p>
//         <p className="ml-19 text-blue-600">HTML5</p>
//       </div>
      
//       <div className='flex'>
//         <p className="font-medium">Tags</p>
//         <p className="ml-23 text-xs leading-relaxed text-blue-700">
//           brain game, browser game, code template, educational game, es6 game, html5 game, 
//           javascript game, kids game, logic game, math game, number quiz, quiz game, 
//           Responsive Game, tailwind css game, web game
//         </p>
//       </div>
      
//       <div>
//         <p className="font-medium">Created</p>
//         <p>14 days ago</p>
//       </div>
      
//       <div className="pt-4 border-t border-gray-200">
//         <p className="text-xs text-gray-500">Fewer Attributes</p>
//         <p className="text-xs text-gray-500 mt-1">© All Rights Reserved Sparks_themes</p>
//         <p className="text-xs text-gray-500">Contact the Envato Market Help Team</p>
//       </div>
//     </div>
//   </div>
// </div>
//           </div>
          
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default SupportPage;