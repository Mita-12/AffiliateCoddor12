import React from "react";
import OfferPage from "../pages/OfferPage";
import { Link } from "react-router-dom"; // Import Link for navigation

const HeroSection = () => {
  const steps = [
    {
      number: "1",
      title: "Join the program",
      description: "Any developer can become an affiliate. Join by creating your unique referral link.",
    },
    {
      number: "2",
      title: "Promote Coder",
      description: "Share your referral link in your content, tutorials, or with your network.",
    },
    {
      number: "3",
      title: "Earn rewards",
      description: "Earn 25% commission for every paid subscription you refer.",
    },
  ];

  return (
    <section className="w-full overflow-hidden mt-16  ">
      <div className="w-full bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-12 items-center px-6 py-12 lg:py-16">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl font-extrabold leading-tight text-gray-900 mb-6">
              Boost Your Income with{" "}
              <span className="text-blue-600">Developer Affiliate Program</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Promote <span className="font-bold text-blue-600">Coder</span>, earn recurring commissions, and support the developer community. Join now and get a{" "}
              <span className="font-bold text-blue-500">25% lifetime commission</span> on every referral—no limits, no expiration.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all hover:scale-105 duration-200">
                Join Now
              </button>
              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 px-6 rounded-full transition-all duration-200">
                Learn More
              </button>
            </div>
            <div className="mt-8 flex items-center">
              <div className="flex -space-x-2">
                <img className="w-10 h-10 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/women/44.jpg" alt="Affiliate" />
                <img className="w-10 h-10 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/men/32.jpg" alt="Affiliate" />
                <img className="w-10 h-10 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/women/68.jpg" alt="Affiliate" />
              </div>
              <p className="ml-4 text-gray-600">
                <span className="font-semibold text-gray-900">1,000+</span> developers already earning
              </p>
            </div>
          </div>
          {/* Add an illustration or image in the second column if needed */}
          <div className="order-1 lg:order-2">
            <div className="bg-blue-50 rounded-xl p-8 h-full min-h-[300px] flex items-center justify-center">
              <svg className="w-full h-auto max-h-[300px] text-blue-200" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z" />
              </svg>
            </div>
          </div>
        </div>
      </div>


      {/* How It Works */}
      <div className=" py-8 px-2    ">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl  font-extrabold text-center mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-800 text-transparent bg-clip-text">
              How It Works
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {steps.map((step, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-xl shadow-lg p-8 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-blue-50 overflow-hidden"
              >
                {/* Decorative element */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>

                {/* Step number with gradient circle */}
                <div className="relative z-10 mb-6">
                  <div className=" bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold rounded-full flex items-center justify-center text-xl ">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {step.description}
                </p>

                {/* Decorative icon (optional) */}
                <div className="text-blue-400 opacity-20 group-hover:opacity-30 transition-opacity absolute -bottom-4 -right-4">
                  <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Success Tips */}
      <div className=" to-white  ">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">

            <h2 className="text-4xl font-bold text-gray-900 pt-6">
              <span className="relative">
                How to Succeed as a
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700">Coder Affiliate</span>
            </h2>

          </div>

          {/* Strategy Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "💻",
                title: "Dev Community Sharing",
                desc: "Post about Coder in forums like Dev.to, Reddit, or Stack Overflow.",
                color: "from-emerald-400 to-emerald-600"
              },
              {
                icon: "✉️",
                title: "Email Marketing",
                desc: "Include Coder in your newsletter campaigns and product updates.",
                color: "from-purple-400 to-purple-600"
              },
              {
                icon: "📝",
                title: "Technical Blogging",
                desc: "Create tutorials or comparisons featuring Coder on your blog.",
                color: "from-slate-400 to-slate-600"
              },
              {
                icon: "📧",
                title: "Bulk Email Marketing",
                desc: "Promote your Coder content through targeted email campaigns.",
                color: "from-fuchsia-400 to-fuchsia-600"
              },
              {
                icon: "🔍",
                title: "Google Ads Campaign",
                desc: "Run targeted search ads for developers looking for coding tools.",
                color: "from-blue-400 to-blue-600"
              },
              {
                icon: "📱",
                title: "Social Media Ads",
                desc: "Boost posts about Coder on Meta platforms (Facebook/Instagram).",
                color: "from-cyan-400 to-cyan-600"
              },
              {
                icon: "🔗",
                title: "Strategic Link Sharing",
                desc: "Share Coder links in relevant online communities and groups.",
                color: "from-violet-400 to-violet-600"
              },
              {
                icon: "🗣️",
                title: "Word-of-Mouth Marketing",
                desc: "Recommend Coder in conversations at meetups and conferences.",
                color: "from-amber-400 to-amber-600"
              },
              {
                icon: "🎥",
                title: "YouTube Content",
                desc: "Create video tutorials and share across social platforms.",
                color: "from-rose-500 to-rose-700"
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative group bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100 overflow-hidden"
              >
                {/* Gradient accent bar */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${item.color}`}></div>

                <div className="flex items-start gap-5">
                  {/* 3D effect icon container */}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} text-white text-xl flex items-center justify-center  transform group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Floating action indicator */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </div>
                </div>

                {/* Subtle hover glow */}
                <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-10 bg-gradient-to-br ${item.color} transition-opacity duration-300 pointer-events-none`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className=" p-6 mt-6">

        <div className="max-w-7xl mx-auto relative">

          {/* Section Header */}
          <div className="text-center mb-16 ">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700">Why Join</span>
              <br />
              <span className="relative inline-block">
                The Coder Affiliate Program?
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-6">
              Join thousands of developers earning recurring commissions by sharing the tools they love
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                emoji: "⚡",
                title: "Top Developer Platform",
                desc: "Promote the most trusted cloud development environment used by Fortune 500 companies",
                color: "from-purple-500 to-indigo-500"
              },
              {
                emoji: "💰",
                title: "High Commissions",
                desc: "Earn 25% recurring commission from every subscription you refer",
                color: "from-amber-400 to-amber-500"
              },
              {
                emoji: "🛠️",
                title: "Premium Resources",
                desc: "Get code samples, demo projects, and marketing assets designed for developers",
                color: "from-blue-400 to-blue-500"
              },
              {
                emoji: "📊",
                title: "Real-Time Analytics",
                desc: "Track clicks, conversions, and earnings in your personalized dashboard",
                color: "from-emerald-400 to-emerald-500"
              },
            ].map((card, idx) => (
              <div
                key={idx}
                className="relative group bg-white rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 overflow-hidden"
              >
                {/* Gradient top accent */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${card.color}`}></div>

                {/* Emoji with gradient background */}
                <div className={`w-16 h-16 ${card.color} bg-gradient-to-br text-white text-2xl flex items-center justify-center rounded-lg mb-6 mx-auto shadow-md`}>
                  {card.emoji}
                </div>

                <h3 className="text-xl font-bold text-center text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {card.desc}
                </p>

                {/* Hover indicator */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button className="relative overflow-hidden group bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <span className="relative z-10 flex items-center justify-center gap-2">
                <span>Start Referring Developers</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              {/* Pulsing animation */}
              <span className="absolute -inset-2 rounded-full bg-blue-400/20 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity"></span>
            </button>
          </div>
        </div>
      </div>
      <OfferPage />
      {/* Removed decorative blobs */}
    </section>
  );
};

export default HeroSection;