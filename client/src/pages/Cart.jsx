import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { ShoppingCart, X, Plus, Minus, BadgeCheck, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const AddToCartPage = () => {
  const navigate = useNavigate();
  const products = [
    {
      id: 1,
      name: "Codder Pro License",
      description: "Complete development toolkit with advanced features",
      price: 149,
      image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=500&auto=format&fit=crop",
      rating: 4.8,
      support: "6 months included",
    },
    {
      id: 2,
      name: "Codder Standard License",
      description: "Basic development toolkit with essential features",
      price: 99,
      image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=500&auto=format&fit=crop",
      rating: 4.5,
      support: "3 months included",
    },
  ];

  // Cart state
  const [quantities, setQuantities] = useState(products.reduce((acc, product) => {
    acc[product.id] = 1;
    return acc;
  }, {}));
  const [cartItems, setCartItems] = useState([]);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (productId) => {
    const productToAdd = products.find(p => p.id === productId);
    const newItem = {
      ...productToAdd,
      quantity: quantities[productId]
    };
    setCartItems([...cartItems, newItem]);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000);
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (productId, newQuantity) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(1, newQuantity)
    }));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />
      <div className="mt-[80px] min-h-screen bg-gray-50 py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Details Column */}
          <div className="lg:col-span-2 space-y-6">
            {products.map((product) => (
              <Card key={product.id} className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold flex items-center gap-2">
                    {product.name}
                    <span className="inline-flex items-center gap-1 text-sm font-medium bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                      <BadgeCheck className="w-4 h-4" />
                      Popular
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-1/3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-auto rounded-lg object-cover border border-gray-200"
                      />
                    </div>
                    <div className="w-full md:w-2/3 space-y-4">
                      <p className="text-gray-600">{product.description}</p>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(product.rating)
                                  ? "text-yellow-400 fill-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">
                          {product.rating}/5.0
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-3xl font-bold text-gray-800">
                          ${product.price}
                        </span>
                        <span className="text-sm text-green-600">
                          Support: {product.support}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 pt-4">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(product.id, quantities[product.id] - 1)}
                            className="h-8 w-8"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <Input
                            type="number"
                            value={quantities[product.id]}
                            onChange={(e) =>
                              updateQuantity(product.id, parseInt(e.target.value) || 1)
                            }
                            className="w-12 text-center border-0 shadow-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            min="1"
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateQuantity(product.id, quantities[product.id] + 1)}
                            className="h-8 w-8"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>

                        <Button
                          onClick={() => handleAddToCart(product.id)}
                          className="bg-[#087096] hover:bg-[#086087] gap-2"
                        >
                          <ShoppingCart className="w-5 h-5" />
                          Add to Cart
                        </Button>
                      </div>

                      {isAdded && (
                        <div className="bg-green-100 text-green-800 px-4 py-2 rounded-md text-sm">
                          Item added to cart!
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Cart Summary Column */}
          <div className="mt-20 space-y-6">
            <Card className="border-0 shadow-sm sticky top-4">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Your Cart
                </CardTitle>
              </CardHeader>
              <CardContent>
                {cartItems.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">
                    Your cart is empty
                  </p>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={`${item.id}-${Math.random()}`}
                        className="flex items-center justify-between border-b border-gray-100 pb-4"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 rounded-md object-cover border border-gray-200"
                          />
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-gray-500">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            ${item.price * item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-500 hover:text-red-500"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
              <CardFooter  className="flex flex-col gap-4 border-t border-gray-100">
                <div className="flex justify-between w-full font-medium">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <Button
                  disabled={cartItems.length === 0}
                  className="w-full bg-[#087096] hover:bg-[#086087]"
                  onClick={() => navigate("/login")}
                >
                  Proceed to Checkout
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AddToCartPage;