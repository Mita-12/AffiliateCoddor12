import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

const Buy = () => {
  const navigate = useNavigate() ;
  // Example product data
  const product = {
    title: "Premium React Dashboard Template",
    price: 49.99,
    description: "A modern, fully responsive React dashboard template with 10+ pre-built pages, charts, and widgets. Perfect for admin panels and analytics dashboards.",
    features: [
      "10+ Pre-built Pages",
      "Fully Responsive Design",
      "Customizable Components",
      "Dark & Light Mode",
      "Detailed Documentation"
    ],
    image: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVhY3R8ZW58MHx8MHx8fDA%3D"
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Buy Now
      </h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Product Image */}
        <div className="w-full md:w-1/2">
          <img
            src={product.image}
            alt={product.title}
            className="rounded-lg shadow-lg w-full h-auto"
          />
        </div>

        {/* Product Details */}
        <div className="w-full md:w-1/2 space-y-4">
          <h2 className="text-2xl font-bold">{product.title}</h2>
          <p className="text-gray-700 dark:text-gray-300">{product.description}</p>
          
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-blue-600">${product.price}</span>
            <Badge variant="secondary" className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
              Instant Download
            </Badge>
          </div>

          <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
            {product.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>

          {/* Payment Options */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Payment Options</h3>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="flex items-center gap-2 bg-white hover:bg-gray-50">
                <span>💳</span> Credit Card
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-white hover:bg-gray-50">
                <span>📱</span> UPI
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-white hover:bg-gray-50">
                <span>🏦</span> Net Banking
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-white hover:bg-gray-50">
                <span>💰</span> Wallet
              </Button>
            </div>
          </div>

          {/* Buy Button */}
          <Button onClick ={()=>{navigate('/success')}} className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300">
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Buy;
