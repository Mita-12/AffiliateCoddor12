// MainContent.jsx
import React from 'react';
import { Routes, Route, Outlet, useLocation } from 'react-router-dom';
import Signup from '../AdminDashboard/SignupAff';
import Login from '../AdminDashboard/LoginAff';
import Footer from '../Affiliate/Footer';
import Home2 from '../pages/Home2';
import Navbar from '../Affiliate/Navbar';
import Dashboard from './DashboardAff';
import SettingsPage from '../pages/Setting';
import Activity from '../Affiliate/Activity';
import AllUsers from '../pages/AllUser';
import OfferPage from '../pages/OfferPage';
import AffiliateProfile from './ProfileAff';
import Sidebar from '../Affiliate/Sidebar';
import Prizes from './Prizes';
import DashboardAff from './DashboardAff';
import Ads from './Advertisement.jsx/Ads';
import Keywords from './Advertisement.jsx/Keyword';
import Campaigns from './Advertisement.jsx/Camapagin';
import AddMoney from './Wallet/Addmoney';
import CreateCampaign from './Advertisement.jsx/CreateCampaign';
import AffiliateWallet from './Wallet/Wallet';
import Withdraw from './Wallet/Withdraw';

// Layout component that includes the Sidebar
const AffiliateLayout = () => {
    const location = useLocation();

    // Routes that need ml-64
    const needsLargeMargin =
        location.pathname.includes('/wallet') ||
        location.pathname.includes('/adaff') ||
        location.pathname.includes('/profile') ||
        location.pathname.includes('/activity') ||
        location.pathname.includes('/offer');

    // Routes that need ml-50
    const needsSmallMargin =
        location.pathname.includes('/setting') ||
        location.pathname.includes('/prize');

    return (
        <div className="flex">
            <Sidebar />
            <div className={`flex-1 overflow-x-hidden ${needsLargeMargin ? 'ml-55' :
                needsSmallMargin ? 'ml-35' : ''
                }`}>
                <Outlet />
            </div>
        </div>
    );
};

function MainContent() {
    const location = useLocation();

    const noFooterPaths = ['/signup', '/login', '/dashboard', '/setting', '/wallet', '/profile/:id','affiliate/profile/:id', '/activity', '/offer', '/affiliate/dashboard', '/ads', '/camapagin', '/createcampaign ', '/keyword', '/affiliate/ads', '/affiliate/alluser', '/affiliate/wallet', '/affiliate/prize', '/affiliate/camapagin', '/affiliate/createcampaign', '/affiliate/keyword', '/addmoney', '/affiliate/addmoney'
        , '/affiliate/withdraw',
    ];
    const shouldShowFooter =
        !noFooterPaths.includes(location.pathname) && location.pathname !== '*';

    return (
        <>
            <Routes>
                {/* Routes without sidebar */}
                <Route path="/" element={<Home2 />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />
                <Route path="/navbar" element={<Navbar />} />


                {/* Routes with sidebar */}
                <Route element={<AffiliateLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/affiliate/dashboard" element={<DashboardAff />} />
                    <Route path="/affiliate/ads" element={<Ads />} />

                    <Route path="/setting" element={<SettingsPage />} />
                    <Route path="/wallet" element={<AffiliateWallet />} />
                    <Route path="/affiliate/wallet" element={<AffiliateWallet />} />

                    <Route path="/profile/:id" element={<AffiliateProfile/>} />
                    <Route path="/affiliate/profile/:id" element={<AffiliateProfile />} />


                    <Route path="/activity" element={<Activity />} />

                    <Route path="/alluser" element={<AllUsers />} />
                    <Route path="/affiliate/alluser" element={<AllUsers />} />

                    <Route path="/offer" element={<OfferPage />} />
                    <Route path="/ads" element={<Ads />} />
                    <Route path="/camapagin" element={<Campaigns />} />
                    <Route path="/affiliate/camapagin" element={<Campaigns />} />

                    <Route path="/createcampaign" element={<CreateCampaign />} />
                    <Route path="/affiliate/createcampaign" element={<CreateCampaign />} />

                    <Route path="/keyword" element={<Keywords />} />
                    <Route path="/affiliate/keyword" element={<Keywords />} />

                    <Route path="/wallet" element={<AffiliateWallet />} />
                    <Route path="/affiliate/wallet" element={<AffiliateWallet />} />

                    <Route path="/addmoney" element={<AddMoney />} />
                    <Route path="/affiliate/addmoney" element={<AddMoney />} />


                    <Route path="/withdraw" element={<Withdraw />} />
                    <Route path="/affiliate/withdraw" element={<Withdraw />} />



                    <Route path="/prize" element={<Prizes />} />
                    <Route path="/affiliate/prize" element={<Prizes />} />

                </Route>
            </Routes>
            {shouldShowFooter && <Footer />}

        </>
    );
}

export default MainContent;