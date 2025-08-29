import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import Signup from "./auth/Signup";
import Login from "./auth/Login";
import HtmlTemplate from "./Navbar Buttons/HtmlTemplate";
import Script from "./Navbar Buttons/Script";
import AboutUs from "./pages/Aboutus";
import Domain from "./pages/Domain";
import Php from "./Trending/Php";
import BuyProducts from "./pages/Buy";
import Buy from "./pages/Buy";
import Success from "./pages/Success";
import UiTemplates from "./Navbar Buttons/UiTemplates";
import MobileScript from "./Navbar Buttons/MobileScript";
import Blog from "./pages/Blog";
import ReactNativeSellingPage from "./Navbar Buttons/ReactNativeSellingPage";
import FlutterSellingPage from "./pages/FlutterSellingPage";
import UpdateDetails from "./auth/UpdateDetails";
import GameSellingPage from "./BrowseTemplates/GameSellingPage";
import SwiftSellingPage from "./BrowseTemplates/SwiftSellingPage";
import Wordpress from "./QuickSearches/Wordpress";
import Tools from "./Navbar Buttons/Tools";
import SellPage from "./pages/SellPage";
import ExploreProjects from "./pages/ExploreProjects";
import AllThemesModal from "./pages/AllThemeModal";
import Templates from "./pages/Templates";
import FindFreelanceDevelopers from "./pages/FindFreelanceDeveloper";
import SubmitSaaSTool from "./pages/SubmitSaasTool";
import BuyPage from "./pages/BuyPage";
import ReactTemplates from "./Trending/ReactTemplates";
import AngularTemplates from "./Trending/AngularTemplates";
import ExpressTemplates from "./Trending/ExpressTemplates";
import LivePreview from "./pages/LivePreview";
import LearnMore from "./pages/LearnMore";
import LiveStreaming from "./QuickSearches/LiveStreaming";
import Lms from "./QuickSearches/Lms";
import Portfolio from "./QuickSearches/Portfolio";
import BookingSystem from "./QuickSearches/BookingSystem";
import JavaScriptTemplates from "./Trending/JavascriptTemplates";
import Education from "./QuickSearches/Education";
import CryptoTools from "./QuickSearches/CryptoTools";
import AdminPanel from "./QuickSearches/AdminPanel";
import EcommerceSellingPage from "./pages/EcommerceSellingPage";
import NestedPopover from "./auth/Popover";
import Dashboard from "./AdminDashboard/Dashboard";
import LivePreview2 from "./pages/LivePreview2";
import Review from "./pages/Review";
import AuthorProfile from "./pages/AuthorProfile";
import SendyourProblem from "./pages/SendyourProblem";
// import Cart from "./pages/Cart";
import SellerProfile from "./Seller/SellerProfile";
 import ChatPage from "./Seller/Chatpage";
 import UploadProduct from "./Seller/UploadProduct";
import WithdrawalPage from "./Seller/withdrawal";
import Admin from "./AdminDashboard/Admin";
import Sidebar from "./buyer/BuyerProfile"
import Profile from "./buyer/Profile";
import Wishlist from "./buyer/Wishlist";
import Cart from "./buyer/Cart";
import OrderHistory from "./buyer/OrderHistory";
import Update from "./buyer/Update";
import Download from "./buyer/Download";
import BiddingAuction from "./buyer/BiddingAuction";
import Product from "./buyer/Product";
import SignupAff from "./AdminDashboard/SignupAff";
import LoginAff from "./AdminDashboard/LoginAff";
import CheckoutPage from "./buyer/CheckoutPage";
import PageBuilderInfo from "./pages/Pagebuilderinfo";
import SliderInfo from "./pages/Sliderinfo";
import MailchimpInfo from "./pages/Mailchimpinfo";
import FeatureDetailsWrapper from "./pages/FeatureDetailsWrapper";
import CalendarInfo from "./pages/CalenderInfo";
import CarouselInfo from "./pages/CarouselInfo";
import BootstrapInfo from "./pages/LearnMore";
import IconsInfo from "./pages/Icons";
import HTML5Info from "./pages/Html5";
import JQueryInfo from "./pages/Jquery";
import CSS3Info from "./pages/CSS3Info";
import ValidationInfo from "./pages/ValidationInfo";
import FontsInfo from "./pages/FontsInfo";
import MainContent from "./pages/MainContent";
import Home2 from "./pages/Home2";
import SettingsPage from "./pages/Setting";
import AllUsers from "./pages/AllUser";
import ProfileAff from "./pages/ProfileAff";
import AffiliateProfile from "./pages/ProfileAff";
// import AffiliateWallet from "./pages/Wallet";
// import AffiliateAdsPage from "./pages/AdvertiseAff";
// import ProtectedRoute from "./auth/ProtectedRoute";
// import AdminRoute from './AdminDashboard/AdminRoute';
import ListDomain from './Seller/ListDomain';
import DomainAuctionSection from './Seller/DomainAuctionSection';
import SupportLogin from "./auth/SupportLogin";
// import { AuthProvider } from "./context/AuthContext";
// import { useAuth } from "./context/useAuth";
// import AffiliateAdsPage from "./pages/AdvertiseAff";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/updatedetails",
    element: <UpdateDetails />,
  },
  {
    path: "/html",
    element: <HtmlTemplate />,
  },
  {
    path: "/script",
    element: <Script />,
  },
  {
    path: "/aboutus",
    element: <AboutUs />,
  },
  {
    path: "/domain",
    element: <Domain />,
  },
  {
    path: "/php",
    element: <Php />,
  },

  {
    path: "/success",
    element: <Success />,
  },
  {
    path: "/uitemplate",
    element: <UiTemplates />,
  },
  {
    path: "/mobileScript",
    element: <MobileScript />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/reactnative",
    element: <ReactNativeSellingPage />,
  },
  {
    path: "/flutter",
    element: <FlutterSellingPage />,
  },
  {
    path: "/swift",
    element: <SwiftSellingPage />,
  },
  {
    path: "/e-commerce",
    element: <EcommerceSellingPage />,
  },
  {
    path: "/games",
    element: <GameSellingPage />,
  },
  {
    path: "/wordpress",
    element: <Wordpress />,
  },
  {
    path: "/tools",
    element: <Tools />,
  },
  {
    path: "/buy",
    element: <BuyPage />,
  },
  {
    path: "/sell",
    element: <SellPage />,
  },
  {
    path: "/exploreprojects",
    element: <ExploreProjects />,
  },
  {
    path: "/allthememodel",
    element: <AllThemesModal />,
  },
  {
    path: "/templates",
    element: <Templates />,
  },
  {
    path: "/developers",
    element: <FindFreelanceDevelopers />,
  },
  {
    path: "/submit-saas",
    element: <SubmitSaaSTool />,
  },
  {
    path: "/react",
    element: <ReactTemplates />,
  },
  {
    path: "/angular",
    element: <AngularTemplates />,
  },
  {
    path: "/express",
    element: <ExpressTemplates />,
  },
  {
    path: "/livepreview",
    element: <LivePreview />,
  },
  {
    path: "/livepreview2/:id",
    element: <LivePreview2 />,
  },
  {
   path: "/learnmore/:featureId",
   element: <FeatureDetailsWrapper />, // You'll need to create this
 },
  {
    path: "/learnmore",
    element: <LearnMore />,
  },
 {
  path: "/learnmore/page-builder",
  element: <PageBuilderInfo />,
},
 {
  path: "/learnmore/mailchimp",
  element: <MailchimpInfo />,
},
 {
  path: "/learnmore/slider",
  element: <SliderInfo />,
},
 {
  path: "/learnmore/calender",
  element: <CalendarInfo />,
},
 {
  path: "/learnmore/carousel",
  element: <CarouselInfo />,
},
 {
  path: "/learnmore/bootstrap",
  element: <BootstrapInfo />,
},
{
  path: "/learnmore/icons",
  element: <IconsInfo />,
},
{
  path: "/learnmore/html5",
  element: <HTML5Info />,
},
{
  path: "/learnmore/jquery",
  element: <JQueryInfo />,
},
{
  path: "/learnmore/css3",
  element: <CSS3Info />,
},

{
  path: "/learnmore/validation",
  element: <ValidationInfo />,
},
{
  path: "/learnmore/fonts",
  element: <FontsInfo/>,
},
  {
    path: "/live-streaming-app",
    element: <LiveStreaming />,
  },
  {
    path: "/lms",
    element: <Lms />,
  },
  {
    path: "/portfolio",
    element: <Portfolio />,
  },
  {
    path: "/booking-system",
    element: <BookingSystem />,
  },
  {
    path: "/javascript",
    element: <JavaScriptTemplates />,
  },
  {
    path: "/education",
    element: <Education />,
  },
  {
    path: "/crypto-tools",
    element: <CryptoTools />,
  },
  {
    path: "/admin-panel",
    element: <AdminPanel />,
  },

  {
    path: "/review",
    element: <Review />,
  },
  {
    path: "/author",
    element: <AuthorProfile />,
  },
  {
    path: "/sendyourproblem",
    element: <SendyourProblem />,
  },
  {
    path: "/cart/:id",
    element: <Cart />,
  },
{
  path: "/sellerprofile/:userId",
  element: <SellerProfile />,
},
{
  path:"/list-domain",
   element:<ListDomain />
},
{
  path: "/domaindashboard",
  element: <DomainAuctionSection />,
},

//    {
//   path: "/sellerprofile/:userId",
//   element: (
//     <ProtectedRoute>
//       <SellerProfile />
//     </ProtectedRoute>
//   ),
// },
{
    path: "/messages",
    element: <ChatPage />,
  },
  {
    path: "/messages/:chatId",
    element: <ChatPage />,
  },
   {
    path: "/uploadProduct",
    element: <UploadProduct />,
  },
  {
    path:"/withdrawals/:userId",
    element: <WithdrawalPage />
  },
    {
    path:"/admin",
    element: <Admin />
  },
  {
path: "/support/login",
element:<SupportLogin  />
  },
  {
    path:"/admin/dashboard",
    element: <Dashboard />
  },

  {
    path:"/affiliate/signup",
    element: <SignupAff/>
  },

  
  {
    path:"/affiliate/login",
    element: <LoginAff />
  },
   {
    path:"/checkout/:id",
    element: <CheckoutPage/>
  },
  // Affiliate Routes
  // {
  //   path: "/affiliate/*",
  //   element: <MainContent />,
  //   children: [
  //     {
  //       index: true,
  //       element: <Home2 />,
  //     },
  //     {
  //       path: "signup",
  //       element: <SignupAff />,
  //     },
  //     {
  //       path: "login",
  //       element: <LoginAff />,
  //     },
  //     {
  //       path: "dashboard",
  //       element: <Dashboard />,
  //     },
  //     {
  //       path: "maincontent",
  //       element: <MainContent/>,
  //     },
  //      {
  //       path: "setting",
  //       element: <SettingsPage/>,
  //     },
  //      {
  //       path: "alluser",
  //       element: <AllUsers/>,
  //     },
  //   {
  //       path: "profile/:id",  // This is the correct nested path
  //       element: <AffiliateProfile/>,
  //     },
  //     //  {
  //     //   path: "profile",
  //     //   element: <AffiliateProfile/>,
  //     // },
      

  //      {
  //       path: "wallet",
  //       element: <AffiliateWallet/>,
  //     },
  //     {
  //       path: "adaff",
  //       element: <AffiliateAdsPage/>,
  //     },
  //   ],
  // },


// {
//   path: "/affiliate/*",
//   element: <MainContent />, // Your layout for affiliate routes
//   children: [
//     { path: "dashboard", element: <Dashboard /> },
//     { path: "setting", element: <SettingsPage /> },
//     { path: "wallet", element: <AffiliateWallet /> },
//     { path: "profile/:id", element: <AffiliateProfile /> }, // ✅ Required
//     { path: "alluser", element: <AllUsers /> },
//     { path: "adaff", element: <AffiliateAdsPage /> },
//   ],
// },
{
  path: "/affiliate/*",
  element: <MainContent />,
  children: [
    { path: "dashboard", element: <Dashboard /> },
    { path: "setting", element: <SettingsPage /> },
    // { path: "wallet", element: <AffiliateWallet /> },
    { path: "profile/:id", element: <AffiliateProfile /> },  // ✅ Only this one
    { path: "alluser", element: <AllUsers /> },
    // { path: "adaff", element: <AffiliateAdsPage /> },
  ],
},


// {
//   path: "/admin/dashboard",
//   element: (
//     <AdminRoute>
//       <Dashboard />
//     </AdminRoute>
//   )
// },
  {
    path: "/buyerprofile/:id/*",
    element: <Sidebar />,
    children: [
      { path: "profile", element: <Profile /> },
      { path: "products", element: <Product /> },
      { path: "wishlist", element: <Wishlist /> },
      { path: "cart", element: <Cart /> },
      { path: "order-history", element: <OrderHistory /> },
      { path: "update-profile", element: <Update /> },
      { path: "download", element: <Download /> },
      {path:"messages/:chatId",element: <ChatPage />},
      { path: "biddingauction", element: <BiddingAuction /> },
      { index: true, element: <Profile /> },
    ],
  },
]);

function App() {
  return (
    <div>
      {/* <AuthProvider> */}
      <RouterProvider router={appRouter}  />
      {/* </AuthProvider> */}
    </div>
  );
}

export default App;
