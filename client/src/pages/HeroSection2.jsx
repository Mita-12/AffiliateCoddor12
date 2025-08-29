import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Sell Your Code Projects",
    description:
      "List and sell your open-source or commercial code projects to global developers and businesses.",
    bulletPoints: [
      "Global Developer Reach",
      "Built-in Licensing & Protection"
    ],
    buttons: [
      { label: "Explore Projects", to: "/exploreprojects" },
      { label: "Start Selling", to: "/login" }
    ],
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=60"
  },
  {
    title: "Become An Affiliate",
    description:
      "Join our affiliate program and earn commissions by promoting our products. Share your unique link and start earning today!",
    bulletPoints: [
      "Earn up to 5% commission on every sale",
      "Real-time tracking dashboard",
      "Monthly payout options",
      
    ],
    buttons: [
      { label: "Affiliate", to: "/affiliate" },
      { label: "Sign Up Now", to: "/affiliate/signup", variant: "primary" }
    ],
    image:
      "https://images.pexels.com/photos/6693666/pexels-photo-6693666.jpeg?auto=compress&cs=tinysrgb&w=600"
}
];

const cards = [
  {
    title: "Explore Web Templates",
    subtitle: "Pre-built React, Tailwind, and HTML themes.",
    image:
      "https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=400&q=60",
    to: "/templates"
  },
  {
    title: "Explore Scripts/Codes",
    subtitle: "From quick fixes to full-stack builds.",
    image:
      "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=400&q=60",
    to: "/script"
  },
  {
    title: "Explore Mobile App Templates",
    subtitle: "Get feedback and early adopters from us",
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=400&q=60",
    // to: "/submit-saas"
    to:"/mobileScript"
  },
  {
    title: "Explore UI/UX Templates",
    subtitle:
      "Submit your repo",
    image:
      "https://images.pexels.com/photos/4792726/pexels-photo-4792726.jpeg?auto=compress&cs=tinysrgb&w=600",
    to: "/uitemplate",
    highlight: true
  }
];

export default function MarketplaceServices() {
  return (
    <div className="px-4 py-10 max-w-7xl mx-auto">
      <h2 className="text-center text-lg font-semibold mb-10 text-blue-800">
        How can Coddor help you today?
      </h2>

      {/* Service Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {services.map((service, idx) => (
          <Card
            key={idx}
            className="hover:shadow-xl hover:scale-[1.02] transition-all border border-gray-200"
          >
            <CardContent className="p-6">
              <h3 className="text-md font-semibold mb-2 text-blue-700">
                {service.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4">{service.description}</p>
              <ul className="text-sm text-gray-500 mb-4 list-disc list-inside space-y-1">
                {service.bulletPoints.map((bp, i) => (
                  <li key={i}>{bp}</li>
                ))}
              </ul>
              <div className=" flex flex-wrap gap-3 mb-4">
                {service.buttons.map((btn, i) => (
                  <Link to={btn.to} key={i}>
                    <Button variant={i === 0 ? "outline" : "default"}className ="bg-[#087096] text-white hover:scale-103">
                      {btn.label}
                    </Button>
                  </Link>
                ))}
              </div>
              <div className="overflow-hidden rounded-md">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover rounded-md transition-transform duration-300 hover:scale-105"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Highlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <Link to={card.to} key={idx}>
            <Card
              className={`p-4 hover:shadow-md transition-shadow border cursor-pointer hover:scale-[1.02] ${
                card.highlight ? "bg-blue-600 text-white" : ""
              }`}
            >
              <div className="overflow-hidden rounded mb-4">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-32 object-cover rounded transition-transform duration-300 hover:scale-105"
                />
              </div>
              <h4 className="font-semibold text-sm mb-1">{card.title}</h4>
              <p className="text-xs">{card.subtitle}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
