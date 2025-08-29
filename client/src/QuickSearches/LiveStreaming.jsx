// import React from "react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../pages/Navbar";
// import Footer from "../pages/Footer";

// const features = [
//   "Real-time chat & reactions",
//   "Multi-device compatibility",
//   "Stream scheduling & reminders",
//   "Custom branding",
//   "Secure payments integration",
//   "Analytics dashboard",
// ];

// const pricing = [
//   {
//     name: "Standard",
//     price: "$49",
//     features: [
//       "Single site license",
//       "All core features",
//       "6 months support",
//     ],
//   },
//   {
//     name: "Extended",
//     price: "$149",
//     features: [
//       "Unlimited sites",
//       "All core features",
//       "Priority support",
//     ],
//   },
// ];

// const LiveStreaming = () => {
//   const navigate = useNavigate();
//   return (
//     <>
//       <Navbar />
//       <div className="mt-[80px] bg-gradient-to-br from-cyan-50 to-blue-100 flex flex-col items-center">
//         {/* Hero Section */}
//         <section className="w-full max-w-3xl text-center py-16 px-4">
//           <Badge className="mb-4 bg-[#087096] text-white text-sm">NEW</Badge>
//           <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
//             Buy & Sell <span className="text-[#087096]">Live Streaming</span> App/Website Templates
//           </h1>
//           <p className="text-lg text-gray-600 mb-8">
//             Discover, buy, or sell modern, responsive live streaming templates. Everything you need for a seamless streaming experience—whether you're building or sharing!
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Button
//               onClick={() => navigate('/buy')}
//               size="lg"
//               className="bg-[#087096] text-white px-8 py-4 text-lg"
//             >
//               Buy Templates
//             </Button>
//             <Button
//               variant="outline"
//               onClick={() => navigate('/sell')}
//               size="lg"
//               className="border-[#087096] text-[#087096] px-8 py-4 text-lg"
//             >
//               Sell Your Template
//             </Button>
//           </div>
//         </section>

//         {/* Features Section */}
//         <section className="w-full max-w-4xl py-8 px-4">
//           <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Template Features</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {features.map((feature, idx) => (
//               <Card key={idx} className="bg-white shadow-md border border-gray-200">
//                 <CardContent className="p-4 text-gray-700 text-base">{feature}</CardContent>
//               </Card>
//             ))}
//           </div>
//         </section>

//         {/* Pricing Section */}
//         <section className="w-full max-w-3xl py-12 px-4">
//           <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Pricing</h2>
//           <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
//             {pricing.map((plan) => (
//               <Card key={plan.name} className="w-full md:w-1/2 bg-white shadow-lg border border-gray-200">
//                 <CardHeader>
//                   <CardTitle className="text-xl text-[#087096]">{plan.name}</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-3xl font-bold mb-2">{plan.price}</div>
//                   <ul className="mb-4 space-y-2">
//                     {plan.features.map((f, i) => (
//                       <li key={i} className="text-gray-700">{f}</li>
//                     ))}
//                   </ul>
//                   <Button className="w-full bg-[#087096] text-white">Choose {plan.name}</Button>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </section>

//         {/* FAQ or Tabs Section */}
//         <section className="w-full max-w-2xl py-8 px-4">
//           <Tabs defaultValue="details" className="w-full">
//             <TabsList className="flex space-x-2 mb-4">
//               <TabsTrigger value="details">Details</TabsTrigger>
//               <TabsTrigger value="faq">FAQ</TabsTrigger>
//             </TabsList>
//             <TabsContent value="details">
//               <p className="text-gray-700">
//                 Our templates are built with React, Tailwind CSS, and Shadcn UI for maximum flexibility and modern design. Easy to customize and ready for production.
//               </p>
//             </TabsContent>
//             <TabsContent value="faq">
//               <p className="text-gray-700">
//                 <strong>Q:</strong> Can I use these templates for commercial projects?<br />
//                 <strong>A:</strong> Yes! Both licenses allow commercial use. The Extended license is required for unlimited sites.<br /><br />
//                 <strong>Q:</strong> How do I sell my template?<br />
//                 <strong>A:</strong> Click "Sell Your Template" above and follow the submission process.
//               </p>
//             </TabsContent>
//           </Tabs>
//         </section>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default LiveStreaming;

import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../pages/Navbar";
import Footer from "../pages/Footer";
import "animate.css";

// Example live streaming templates data
const templates = [
  {
    id: 1,
    name: "Streamly Pro",
    description:
      "All-in-one React live streaming template with chat, donations, and schedule.",
    price: "$149",
    image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
    featured: true,
  },
  {
    id: 2,
    name: "LiveCast Lite",
    description: "Minimal, fast, and mobile-ready live streaming starter kit.",
    price: "$79",
    image: "https://images.pexels.com/photos/799137/pexels-photo-799137.jpeg",
    featured: false,
  },
  {
    id: 3,
    name: "EventStream Pro",
    description:
      "Perfect for events, webinars, and conferences. Includes ticketing.",
    price: "$129",
    image: "https://images.pexels.com/photos/167964/pexels-photo-167964.jpeg",
    featured: false,
  },
  {
    id: 4,
    name: "Gaming Streamer UI",
    description:
      "Twitch-style template for gaming streams, overlays, and live chat.",
    price: "$99",
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
    featured: false,
  },
];

// Banner data
const banners = [
  {
    id: 1,
    title: "Launch Your Own Streaming Platform",
    subtitle: "Premium templates for creators, events, and businesses.",
    image: "https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg",
  },
  {
    id: 2,
    title: "Sell Your Template",
    subtitle: "Join our marketplace and reach a global audience.",
    image: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg",
  },
];

const LiveStreaming = () => {
  const navigate = useNavigate();

  const buyTemplate = (id) => {
    navigate(`/buy/${id}`);
  };

  const sellTemplate = () => {
    navigate("/sell");
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      {/* Banner Carousel */}
      <div className="relative overflow-hidden rounded-b-lg shadow-lg mb-8 mt-[80px]">
        <div className="flex w-full h-48 md:h-64 overflow-x-auto snap-x snap-mandatory">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className="w-full flex-shrink-0 snap-start relative group"
            >
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-4 text-center text-white">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 group-hover:text-yellow-300 transition-colors">
                  {banner.title}
                </h2>
                <p className="text-sm sm:text-base md:text-lg group-hover:text-yellow-200 transition-colors">
                  {banner.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sell CTA */}
      <div className="container mx-auto px-4 flex justify-center mb-8">
        <button
          onClick={sellTemplate}
          className="bg-[#087096] animate__animated animate__zoomIn animate_delay_200 hover:bg-[#065a7a] text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 text-lg"
        >
          Sell Your Live Streaming Template
        </button>
      </div>

      {/* Templates Section */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Featured Live Streaming Templates
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {templates.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden h-40">
                <img
                  src={template.image}
                  alt={template.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
                {template.featured && (
                  <div className="absolute top-2 right-2 bg-yellow-400 text-xs font-bold px-2 py-1 rounded-full">
                    Featured
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2 group-hover:text-blue-600 transition-colors">
                  {template.name}
                </h3>
                <p className="text-gray-700 text-sm mb-3">
                  {template.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-800">
                    {template.price} <br />
                    <span> 23 sales</span>
                  </span>

                  <button
                    onClick={() => buyTemplate(template.id)}
                    className="bg-[#087096] cursor-pointer hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 hover:shadow-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  >
                    Live Preview
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default LiveStreaming;
