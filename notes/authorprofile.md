// import { useState } from 'react';
// import { Button } from '../components/ui/button';
// import Navbar from '../pages/Navbar'
// import Footer from "../pages/Footer"


// const AuthorProfile = () => {
//   const [activeTab, setActiveTab] = useState('portfolio');
//   const [followed, setFollowed] = useState(false);

//   const portfolioItems = [
//     {
//       id: 1,
//       title: "TrustBob - Business Review And Rating Platform (SAAS)",
//       image: "https://s3.envato.com/files/57995371/trustbob-thumbnail.png",
//       price: "$49",
//       sales: "72",
//       rating: "4.5",
//       category: "PHP Scripts"
//     },
//     {
//       id: 2,
//       title: "TrustBob AI Review Writer",
//       image: "https://s3.envato.com/files/636287256/trustbob-ai-review-writer-thumbnail.png",
//       price: "$29",
//       sales: "45",
//       rating: "4.8",
//       category: "PHP Scripts"
//     },
//     {
//       id: 3,
//       title: "TrustBob AI Reviewer",
//       image: "https://s3.envato.com/files/635141373/trustbob-ai-reviewer-thumbnail.png",
//       price: "$39",
//       sales: "38",
//       rating: "4.7",
//       category: "PHP Scripts"
//     },
//     {
//       id: 4,
//       title: "Multi-Currency Codebob",
//       image: "https://s3.envato.com/files/557118912/Multi-Currency-Codebob.png",
//       price: "$25",
//       sales: "112",
//       rating: "4.3",
//       category: "PHP Scripts"
//     },
//     {
//       id: 5,
//       title: "Multi-Currency",
//       image: "https://s3.envato.com/files/555536756/Multi-Currency-80x80.png",
//       price: "$19",
//       sales: "89",
//       rating: "4.2",
//       category: "PHP Scripts"
//     }
//   ];

//   return (
//     <> 
//     <Navbar />
//     <div className="  mt-[160px] sm:mt-[80px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//       {/* Profile Header */}
//       <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
//         <div className="flex flex-col md:flex-row items-start md:items-center">
//           <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
//             <img 
//               src="https://s3.envato.com/files/466902089/vironeer-profile.png" 
//               alt="Vironeer" 
//               className="h-24 w-24 rounded-full object-cover border-2 border-blue-100"
//             />
//           </div>
//           <div className="flex-1">
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between">
//               <div>
//                 <h1 className="text-2xl font-bold">A. Mishra</h1>
//                 <p className="text-gray-600">Member since May 2025</p>
//               </div>
//               <div className="mt-4 md:mt-0">
//                 <Button 
//                   onClick={() => setFollowed(!followed)}
//                   className={`px-6 ${followed ? 'bg-gray-200 text-gray-800' : 'bg-blue-600 text-white'}`}
//                 >
//                   {followed ? '✓ Following' : '+ Follow'}
//                 </Button>
//               </div>
//             </div>
            
//             <div className="mt-4 flex flex-wrap gap-4">
//               <div className="flex items-center">
//                 <span className="font-medium mr-2">4.8</span>
//                 <span className="text-yellow-400">★★★★★</span>
//                 <span className="text-gray-500 ml-2">(128)</span>
//               </div>
//               <div className="flex items-center">
//                 <span className="font-medium">1,243</span>
//                 <span className="text-gray-500 ml-1">sales</span>
//               </div>
//               <div className="flex items-center">
//                 <span className="font-medium">12</span>
//                 <span className="text-gray-500 ml-1">items</span>
//               </div>
//             </div>
            
//             <div className="mt-4">
//               <p className="text-gray-700">
//                 We create high-quality PHP scripts and web applications with clean code and modern design.
//                 Our products are well-documented and come with free updates and support.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Navigation Tabs */}
//       <div className="flex overflow-x-auto w-[60%] scrollbar-hide border-b mb-6">
//          <button
//           onClick={() => setActiveTab('profile')}
//           className={`px-4 py-3 font-medium whitespace-nowrap ${activeTab === 'reviews' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
//         >
//          Profile
//         </button>
//         <button
//           onClick={() => setActiveTab('portfolio')}
//           className={`px-4 py-3 font-medium whitespace-nowrap ${activeTab === 'portfolio' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
//         >
//           Portfolio
//         </button>
       
//         <button
//           onClick={() => setActiveTab('following')}
//           className={`px-4 py-3 font-medium whitespace-nowrap ${activeTab === 'following' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
//         >
//           Following (24)
//         </button>
//         <button
//           onClick={() => setActiveTab('followers')}
//           className={`px-4 py-3 font-medium whitespace-nowrap ${activeTab === 'followers' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
//         >
//           Followers (1.2K)
//         </button>
//       </div>

//       {/* Tab Content */}
//       <div className="w-[60%]  bg-white rounded-lg shadow-sm p-6">
//         {activeTab === 'portfolio' && (
//           <div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {portfolioItems.map(item => (
//                 <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
//                   <div className="relative flex w-80">
//                     <img 
//                       src={item.image} 
//                       alt={item.title} 
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
//                       {item.category}
//                     </div>
//                   </div>
//                   <div className="p-4">
//                     <h3 className="font-bold text-lg mb-2 line-clamp-2">{item.title}</h3>
//                     <div className="flex justify-between items-center">
//                       <span className="text-gray-600">{item.price}</span>
//                       <div className="flex items-center">
//                         <span className="text-yellow-400 mr-1">★</span>
//                         <span className="text-gray-700">{item.rating}</span>
//                         <span className="text-gray-500 mx-1">•</span>
//                         <span className="text-gray-500">{item.sales} sales</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-6 flex justify-center">
//               <Button variant="outline" className="px-6 py-2 border-gray-300">
//                 Load More
//               </Button>
//             </div>
//           </div>
//         )}

//         {activeTab === 'profile' && (
//           <div className=" space-y-6">
//           <img className='' src="https://s3.envato.com/files/471910762/vironeer-preview.png" alt="" />
//           <div>
//             <h2 className='mt-10 font-bold text-[22px] text-[#454545]'  > Crafting Innovative Solutions for a Digital Tomorrow</h2>
//             <hr />
//             <p className='mt-7'>Vironeer is a leading provider of high-quality PHP scripts, web applications, and SaaS solutions. Specializing in user-friendly and feature-rich software, Vironeer empowers businesses and developers with ready-made platforms for content management, e-commerce, file sharing, and more. With a focus on security, scalability, and modern design, Vironeer delivers innovative digital products that streamline online operations and drive success</p>
//           </div>
//           <div>
//             <h2 className='text-[#454545] font-bold text-[22px]'>Contact Support </h2> <hr />
//             <li className='mt-4'>Telegram (Recommend): <a className='text-blue-700' href="https://t.me/vironeer">https://t.me/vironeer</a> </li>
//             <li className='mt-4'> Email: <span className='text-blue-800 cursor-pointer'>support@vironeer.com</span></li>
//           </div>
          
//           <div>
//             <h3 className='mt-10 font-bold text-[22px] text-[#454545] mb-20'>News And Updates</h3>
//          <a  href="www.telegram.in"><Button className={"cursor-pointer"} >
//              <img src="https://camo.envatousercontent.com/dd93fd7f599683f631cffc9e2b8765a89a2653b3/68747470733a2f2f63646e2e7669726f6e6565722e636f6d2f7669726f6e6565722f6f3850513866587556582e6a7067" alt="" />
//             </Button> </a>   
           
//           </div>

//           <div>
//             <h2 className='mt-10 font-bold text-[22px] text-[#454545]' > Public Collections</h2>
//             <div className='flex '>
//               <img className='h-50 w-80' src="https://s3.envato.com/files/466896466/Vironeer.png" alt="" />
//                <img className='h-50 w-80 ml-8' src="https://s3.envato.com/files/466896466/Vironeer.png" alt="" />

//             </div>
//           </div>
       
//        <div>
//         <Button className={"bg-none text-blue-600 cursor-pointer text-[20px]"}>View All Collections</Button>
//        </div>
//           </div>
//         )}

//         {activeTab === 'following' && (
//           <div className="text-center py-10">
//             <p className="text-gray-500">Following 24 authors</p>
//             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-6">
//               {[1, 2, 3, 4, 5, 6, 7, 8].map(user => (
//                 <div key={user} className="flex flex-col items-center">
//                   <img 
//                     src={`https://randomuser.me/api/portraits/${user % 2 === 0 ? 'women' : 'men'}/${user}0.jpg`} 
//                     alt={`User ${user}`}
//                     className="h-16 w-16 rounded-full object-cover mb-2"
//                   />
//                   <span className="text-sm font-medium">user{user}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {activeTab === 'followers' && (
//           <div className="text-center py-10">
//             <p className="text-gray-500">1,234 followers</p>
//             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-6">
//               {[1, 2, 3, 4, 5, 6, 7, 8].map(user => (
//                 <div key={user} className="flex flex-col items-center">
//                   <img 
//                     src={`https://randomuser.me/api/portraits/${user % 2 === 0 ? 'women' : 'men'}/${user}2.jpg`} 
//                     alt={`Follower ${user}`}
//                     className="h-16 w-16 rounded-full object-cover mb-2"
//                   />
//                   <span className="text-sm font-medium">follower{user}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//     <Footer />
//     </>
//   );
// };

// export default AuthorProfile;


import { useState } from 'react';
import { Button } from '../components/ui/button';
import Navbar from '../pages/Navbar';
import Footer from "../pages/Footer";
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Facebook, Instagram } from 'lucide-react';

const AuthorProfile = () => {
  const [activeTab, setActiveTab] = useState('portfolio');
  const [followed, setFollowed] = useState(false);
  const navigate = useNavigate(); 

  const portfolioItems = [
    {
      id: 1,
      title: "TrustBob - Business Review And Rating Platform (SAAS)",
      image: "https://s3.envato.com/files/57995371/trustbob-thumbnail.png",
      price: "$49",
      sales: "72",
      rating: "4.5",
      category: "PHP Scripts"
    },
    {
      id: 2,
      title: "TrustBob AI Review Writer",
      image: "https://s3.envato.com/files/636287256/trustbob-ai-review-writer-thumbnail.png",
      price: "$29",
      sales: "45",
      rating: "4.8",
      category: "PHP Scripts"
    },
    {
      id: 3,
      title: "TrustBob AI Reviewer",
      image: "https://s3.envato.com/files/635141373/trustbob-ai-reviewer-thumbnail.png",
      price: "$39",
      sales: "38",
      rating: "4.7",
      category: "PHP Scripts"
    },
    {
      id: 4,
      title: "Multi-Currency Codebob",
      image: "https://s3.envato.com/files/557118912/Multi-Currency-Codebob.png",
      price: "$25",
      sales: "112",
      rating: "4.3",
      category: "PHP Scripts"
    },
    {
      id: 5,
      title: "Multi-Currency",
      image: "https://s3.envato.com/files/555536756/Multi-Currency-80x80.png",
      price: "$19",
      sales: "89",
      rating: "4.2",
      category: "PHP Scripts"
    }
  ];

  return (
    <> 
      <Navbar />
      <div className="mt-[60px] sm:mt-[80px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-6">
        {/* Main Content (Left Side) */}
        <div className="w-full md:w-2/3 lg:w-3/4 order-1 md:order-1">
          {/* Profile Header */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex flex-col md:flex-row items-start md:items-center">
             <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6 relative">
  <img 
    src="https://s3.envato.com/files/466902089/vironeer-profile.png" 
    alt="Vironeer" 
    className="h-24 w-24 rounded-full object-cover border-2 border-blue-100 shadow-sm"
  />
  {/* Trusted Badge */}
  <div className="absolute -bottom-2 -right-2  rounded-full p-1 ">
    <div className="bg-blue-600 text-white rounded-full p-2 text-[12px] flex items-center justify-center"> Verified
      <CheckCircle className="w-3 h-3 ml-2 text-white" />
    </div>
  </div>
  {/* Tooltip on hover */}
  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
    Verified Support
  </div>
</div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h1 className="text-2xl font-bold">A. Mishra</h1>
                    <p className="text-gray-600">Member since May 2025</p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <Button 
                      onClick={() => setFollowed(!followed)}
                      className={`px-6 ${followed ? 'bg-gray-200 text-gray-800' : 'bg-blue-600 text-white'}`}
                    >
                      {followed ? '✓ Following' : '+ Follow'}
                    </Button>
                  </div>
                </div>
                
                <div className="mt-4 flex flex-wrap gap-4">
                  <div className="flex items-center">
                    <span className="font-medium mr-2">4.8</span>
                    <span className="text-yellow-400">★★★★★</span>
                    <span className="text-gray-500 ml-2">(128)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium">1,243</span>
                    <span className="text-gray-500 ml-1">sales</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium">12</span>
                    <span className="text-gray-500 ml-1">items</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <p className="text-gray-700">
                    We create high-quality PHP scripts and web applications with clean code and modern design.
                    Our products are well-documented and come with free updates and support.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex overflow-x-auto w-full scrollbar-hide border-b mb-6">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-3 font-medium whitespace-nowrap ${activeTab === 'profile' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`px-4 py-3 font-medium whitespace-nowrap ${activeTab === 'portfolio' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
            >
              Portfolio
            </button>
            <button
              onClick={() => setActiveTab('following')}
              className={`px-4 py-3 font-medium whitespace-nowrap ${activeTab === 'following' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
            >
              Following (24)
            </button>
            <button
              onClick={() => setActiveTab('followers')}
              className={`px-4 py-3 font-medium whitespace-nowrap ${activeTab === 'followers' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
            >
              Followers (1.2K)
            </button>
          </div>

          {/* Tab Content */}
          <div className="w-full bg-white rounded-lg shadow-sm p-6">
            {activeTab === 'portfolio' && (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {portfolioItems.map(item => (
                    <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <div className="relative">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                          {item.category}
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-lg mb-2 line-clamp-2">{item.title}</h3>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">{item.price}</span>
                          <div className="flex items-center">
                            <span className="text-yellow-400 mr-1">★</span>
                            <span className="text-gray-700">{item.rating}</span>
                            <span className="text-gray-500 mx-1">•</span>
                            <span className="text-gray-500">{item.sales} sales</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex justify-center">
                  <Button variant="outline" className="px-6 py-2 border-gray-300">
                    Load More
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-6">
                <img className='w-full' src="https://s3.envato.com/files/471910762/vironeer-preview.png" alt="" />
                <div>
                  <h2 className='mt-10 font-bold text-[22px] text-[#454545]'>Crafting Innovative Solutions for a Digital Tomorrow</h2>
                  <hr />
                  <p className='mt-7'>Vironeer is a leading provider of high-quality PHP scripts, web applications, and SaaS solutions. Specializing in user-friendly and feature-rich software, Vironeer empowers businesses and developers with ready-made platforms for content management, e-commerce, file sharing, and more. With a focus on security, scalability, and modern design, Vironeer delivers innovative digital products that streamline online operations and drive success</p>
                </div>
                <div>
                  <h2 className='text-[#454545] font-bold text-[22px]'>Contact Support</h2>
                  <hr />
                  <li className='mt-4'>Telegram (Recommend): <a className='text-blue-700' href="https://t.me/vironeer">https://t.me/vironeer</a></li>
                  <li className='mt-4'>Email: <span className='text-blue-800 cursor-pointer'>support@vironeer.com</span></li>
                </div>
                
                <div>
                  <h3 className='mt-10 font-bold text-[22px] text-[#454545]'>News And Updates</h3>
                  <a href="www.telegram.in"><Button className={"cursor-pointer"}>
                    <img src="https://camo.envatousercontent.com/dd93fd7f599683f631cffc9e2b8765a89a2653b3/68747470733a2f2f63646e2e7669726f6e6565722e636f6d2f7669726f6e6565722f6f3850513866587556582e6a7067" alt="" />
                  </Button></a>
                </div>

                <div>
                  <h2 className='mt-10 font-bold text-[22px] text-[#454545]'>Public Collections</h2>
                  <div className='flex'>
                    <img className='h-50 w-80' src="https://s3.envato.com/files/466896466/Vironeer.png" alt="" />
                    <img className='h-50 w-80 ml-8' src="https://s3.envato.com/files/466896466/Vironeer.png" alt="" />
                  </div>
                </div>
              
                <div>
                  <Button className={"bg-none text-blue-600 cursor-pointer text-[20px]"}>View All Collections</Button>
                </div>
              </div>
            )}

            {activeTab === 'following' && (
              <div className="text-center py-10">
                <p className="text-gray-500">Following 24 authors</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-6">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(user => (
                    <div key={user} className="flex flex-col items-center">
                      <img 
                        src={`https://randomuser.me/api/portraits/${user % 2 === 0 ? 'women' : 'men'}/${user}0.jpg`} 
                        alt={`User ${user}`}
                        className="h-16 w-16 rounded-full object-cover mb-2"
                      />
                      <span className="text-sm font-medium">user{user}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'followers' && (
              <div className="text-center py-10">
                <p className="text-gray-500">1,234 followers</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-6">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(user => (
                    <div key={user} className="flex flex-col items-center">
                      <img 
                        src={`https://randomuser.me/api/portraits/${user % 2 === 0 ? 'women' : 'men'}/${user}2.jpg`} 
                        alt={`Follower ${user}`}
                        className="h-16 w-16 rounded-full object-cover mb-2"
                      />
                      <span className="text-sm font-medium">follower{user}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full md:w-1/3 lg:w-1/4 order-2 md:order-2">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-28">
            <div className="space-y-4">
              <div className="border-b pb-4">
                <img src="https://s3.envato.com/files/635008386/trustbob-thumbnail.png" alt="" />
                <h3 className="font-bold text-lg">Trustbob - Business Review And Rating Platform (SAAS)</h3>
                <p className="text-gray-600">72 purchases</p>
              </div>
              
              <div className="border-b pb-4">
                <p className="text-gray-600">57 CodeCanyon Items</p>
              </div>
              
              <div className="border-b pb-4">
                <p className="flex items-center text-gray-600">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                  I am available for Freelance hire
                </p>
              </div>
              
              <div className="border-b pb-4">
                <p onClick={()=> navigate('/login')} className="text-blue-600 cursor-pointer">Email Mishra</p>
                <p className="text-sm text-gray-500 mt-1">Please sign in to contact this author.</p>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Social profiles</h4>
                <div className="flex space-x-3">
                  <a href="#" className="text-blue-500 hover:text-blue-700 text-xl"> <Facebook /> </a>
                  <a href="#" className="text-blue-400 hover:text-blue-600 text-xl"> <Instagram color="#d90d0d" /></a>
                  <a href="#" className="text-red-500 hover:text-red-700 text-xl"> </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AuthorProfile;