import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const demoProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "$99.99",
    image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "$149.99",
    image: "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: "$49.99",
    image: "https://media.istockphoto.com/id/1051243766/photo/gamer-workspace-concept-top-view-a-gaming-gear-mouse-keyboard-with-rgb-color-joystick-headset.jpg?s=1024x1024&w=is&k=20&c=hT5RR7micVtZ8y-OAqq_T_g0sNkPW6_h3fSJCYe8OyE=",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: "$79.99",
    image: "https://media.istockphoto.com/id/924827878/photo/bluetooth-speaker-isolated-on-white-background.jpg?s=1024x1024&w=is&k=20&c=SYhhDXpv6U-ln6DThV0iN8RMwr0ruaxlIbrt83fe0ik=",
  },
];

const EcommercePreview = () => {
  return (
    <>   
    <Navbar />
    <div className="min-h-screen mt-[80px] bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="bg-cyan-600 shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">ShopEasy</h1>
          <nav className="space-x-4">
            <a href="#" className="text-gray-700 hover:text-blue-600">Home</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Products</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-100 py-16 text-center">
        <h2 className="text-4xl font-bold mb-4">Welcome to ShopEasy</h2>
        <p className="text-lg text-blue-700 mb-6">Your favorite tech products, delivered to your door.</p>
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
          Shop Now
        </button>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-12">
        <h3 className="text-2xl font-semibold mb-8 text-center">Featured Products</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {demoProducts.map((product) => (
            <div key={product.id} className="bg-white p-4 rounded shadow hover:shadow-md transition">
              <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded mb-4" />
              <h4 className="text-lg font-semibold mb-2">{product.name}</h4>
              <p className="text-blue-600 font-bold">{product.price}</p>
              <button className="mt-3 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-4 text-center">
        <p className="text-sm text-gray-600">&copy; {new Date().getFullYear()} ShopEasy. All rights reserved.</p>
      </footer>
    </div>
    <Footer />
    </>
  );
};

export default EcommercePreview;
