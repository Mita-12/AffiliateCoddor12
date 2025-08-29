import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import Navbar from "./Navbar";
import Footer from "./Footer";

const  BuyPage = () => {
  return (
    <>
   <Navbar />
    <div className="min-h-screen  mt-[80px] bg-gradient-to-br from-white to-gray-50 py-16 px-6">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Purchase the Ultimate HTML5 Template
        </h1>
        <p className="text-lg text-gray-500">
          Beautiful, responsive, and packed with features. Get your copy now and launch your project with confidence.
        </p>
      </div>

      <div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <Card className="p-8 bg-white shadow-xl rounded-3xl border border-gray-200">
          <CardContent className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 text-center">What’s Included</h2>
            <ul className="list-disc list-inside text-left text-gray-600 space-y-1">
              <li>Fully Responsive HTML5 Template</li>
              <li>50+ Pre-built Components</li>
              <li>Clean, Valid Code with W3C Validation</li>
              <li>Bootstrap 5 + Tailwind CSS Styling</li>
              <li>Lifetime Updates</li>
              <li>Customer Support via Email</li>
            </ul>
            <div className="text-center">
              <p className="text-4xl font-bold text-green-600 mb-4">$29</p>
          
              <Button className="text-white bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl text-lg">
                Buy Now
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    <Footer />
     </>
  );
};

export default BuyPage;
