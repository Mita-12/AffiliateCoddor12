import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { useNavigate } from "react-router-dom";

const Blog = () => {
  // Custom color variables (if you want to use them in your CSS)
  // Otherwise, Tailwind utility classes are used directly below.
   
  const navigate = useNavigate();
  

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Main Title */}
      <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Welcome to Coddor: The Ultimate Marketplace for Code & Domains
      </h1>

      {/* What is Coddor? */}
      <Card className="mb-8 border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-blue-700 dark:text-blue-400">
            What is Coddor?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 dark:text-gray-300">
            Coddor is an innovative online marketplace designed specifically for the coding and web development community. It connects sellers who want to offer their code, scripts, or templates with buyers who need ready-made solutions for their projects. Additionally, Coddor features a unique domain auction system, allowing users to bid on premium domain names.
          </p>
        </CardContent>
      </Card>

      {/* Key Features */}
      <h2 className="text-2xl font-bold mb-4 text-blue-800 dark:text-blue-300">
        Key Features
      </h2>
      <ul className="space-y-3 mb-8">
        <li className="flex items-start">
          <Badge variant="secondary" className="mr-3 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
            Buy and Sell Code/Templates
          </Badge>
          <span className="text-gray-700 dark:text-gray-300">
            Sellers can upload and price their code or templates; buyers can browse and purchase.
          </span>
        </li>
        <li className="flex items-start">
          <Badge variant="secondary" className="mr-3 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
            Domain Auction Bidding
          </Badge>
          <span className="text-gray-700 dark:text-gray-300">
            List domains for auction or bid on premium domains in real-time.
          </span>
        </li>
        <li className="flex items-start">
          <Badge variant="secondary" className="mr-3 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200">
            Advertisement Banners
          </Badge>
          <span className="text-gray-700 dark:text-gray-300">
            Promote products or services with featured ad banners throughout the platform.
          </span>
        </li>
      </ul>

      {/* Why Choose Coddor? */}
      <Card className="mb-8 border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-blue-700 dark:text-blue-400">
            Why Choose Coddor?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <h3 className="font-semibold mb-2 text-blue-600 dark:text-blue-300">
            For Sellers
          </h3>
          <ul className="list-disc pl-6 mb-4 text-gray-700 dark:text-gray-300 space-y-1">
            <li>Monetize your skills by selling code, templates, or domains.</li>
            <li>Set your own prices or let the market decide through auctions.</li>
            <li>Reach a global audience of buyers.</li>
          </ul>
          <h3 className="font-semibold mb-2 text-blue-600 dark:text-blue-300">
            For Buyers
          </h3>
          <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-1">
            <li>Purchase ready-made code or templates to save time.</li>
            <li>Bid on unique and valuable domain names for your next project.</li>
            <li>Buy from trusted sellers with verified reviews.</li>
          </ul>
        </CardContent>
      </Card>

      {/* How It Works */}
      <h2 className="text-2xl font-bold mb-4 text-blue-800 dark:text-blue-300">
        How It Works
      </h2>
      <Card className="mb-8 border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-blue-700 dark:text-blue-400">
            Get Started in Four Simple Steps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal pl-6 space-y-2 text-gray-700 dark:text-gray-300">
            <li>
              <strong>Sign Up:</strong> Create your Coddor account in minutes.
            </li>
            <li>
              <strong>List or Browse:</strong> Upload your code, template, or domain for sale, or browse available listings.
            </li>
            <li>
              <strong>Buy or Bid:</strong> Purchase code or templates instantly, or bid on domains in real-time auctions.
            </li>
            <li>
              <strong>Complete the Transaction:</strong> Use a secure payment gateway for code/templates, or complete domain transfer after auction.
            </li>
          </ol>
        </CardContent>
      </Card>

      {/* Advertisement Banners */}
      <h2 className="text-2xl font-bold mb-4 text-blue-800 dark:text-blue-300">
        Advertisement Banners
      </h2>
      <Card className="mb-6 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/30 border border-blue-200 dark:border-blue-700 shadow-md hover:shadow-lg transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-blue-800 dark:text-blue-200">
            🔥 Trending Now: React Template Bundle – 50% OFF!
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-700 dark:text-blue-300">
            Get premium React templates for your next project. Limited time offer!
          </p>
        </CardContent>
      </Card>
      <Card className="mb-8 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-900/30 border border-green-200 dark:border-green-700 shadow-md hover:shadow-lg transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-green-800 dark:text-green-200">
            🚀 Bid Now: techstartup.com
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-green-700 dark:text-green-300">
            Rare domain available for auction. Don’t miss your chance!
          </p>
        </CardContent>
      </Card>

      {/* Join the Community */}
      <Card className="border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-blue-700 dark:text-blue-400">
            Join the Coddor Community
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            Coddor is more than just a marketplace—it’s a community of developers, designers, and entrepreneurs. Connect, collaborate, and grow your business with us.
          </p>
          <Button onClick= {() =>navigate('/login')} className="mt-2 bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300">
            Sign Up Today
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Blog;
