// import React from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';

// const AboutUs = () => {
//   return (
//     <>
//     <Navbar />
//     <div className="min-h-screen mt-[60px]  bg-gray-50 px-6 py-12">
//       <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-8">
//         <h1 className="text-3xl font-bold text-blue-700 mb-6">About Us</h1>

//         <p className="text-gray-700 mb-4">
//           Welcome to <span className="font-semibold text-blue-600">Coddor</span> — your ultimate destination for
//           ready-to-use templates, scripts, and mobile app tools. We’re passionate about helping developers and businesses
//           save time, launch faster, and build beautiful digital experiences.
//         </p>

//         <p className="text-gray-700 mb-4">
//           Our mission is simple: <span className="italic text-blue-500">Make development efficient and accessible</span>.
//           Whether you’re a beginner or an experienced developer, we aim to provide resources that help bring your ideas
//           to life.
//         </p>

//         <h2 className="text-2xl font-semibold text-blue-600 mt-8 mb-3">What We Offer</h2>
//         <ul className="list-disc list-inside text-gray-700 space-y-2">
//           <li>HTML, React, and mobile app templates</li>
//           <li>Custom UI components and starter kits</li>
//           <li>Scripts and automations to boost productivity</li>
//           <li>Domain auctions and marketplace</li>
//         </ul>

//         <h2 className="text-2xl font-semibold text-blue-600 mt-8 mb-3">Why Choose Us?</h2>
//         <ul className="list-disc list-inside text-gray-700 space-y-2">
//           <li>Developer-friendly code and easy-to-use templates</li>
//           <li>Affordable pricing with lifetime access</li>
//           <li>Regular updates and community support</li>
//           <li>Handcrafted with care by experienced developers</li>
//         </ul>

//         <p className="text-gray-700 mt-8">
//           Thank you for being part of our journey. We're here to help you code smarter, not harder. 🚀
//         </p>
//       </div>
//     </div>
//     <Footer />
//      </>
    
//   );
// };

// export default AboutUs;


import React from "react";

const About = () => {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate__animated animate__fadeInDown">
            About CloudSat
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto animate__animated animate__fadeInUp">
            Your trusted partner in cloud services, DevOps, and digital transformation.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 px-6 md:px-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6">Who We Are</h2>
        <p className="text-lg leading-relaxed text-gray-700">
          CloudSat is a cloud consulting and services company focused on helping businesses scale, secure, and optimize their infrastructure. Our team of experts delivers tailored solutions in cloud engineering, automation, and infrastructure as code. Whether it's migrating to the cloud or optimizing Kubernetes clusters, we make technology work for you.
        </p>
      </section>

      {/* Mission Section */}
      <section className="bg-gray-100 py-16 px-6 md:px-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6 text-center">Our Mission</h2>
          <p className="text-lg text-gray-700 text-center">
            To empower organizations with robust, scalable, and efficient cloud-native solutions, enabling faster innovation and better performance.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 md:px-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-4xl font-bold text-blue-600">50+</h3>
            <p className="text-gray-600 mt-2">Clients Served</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-blue-600">100+</h3>
            <p className="text-gray-600 mt-2">Projects Delivered</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-blue-600">10+</h3>
            <p className="text-gray-600 mt-2">Industries Covered</p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-16 px-6 md:px-20">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-10">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-2">Innovation</h4>
              <p className="text-gray-700">
                Continuously pushing the boundaries of what’s possible with technology.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Integrity</h4>
              <p className="text-gray-700">
                Being transparent, honest, and accountable in everything we do.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Excellence</h4>
              <p className="text-gray-700">
                Delivering high-quality solutions that exceed expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Call to Action */}
      <section className="bg-blue-600 text-white py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Ready to take your cloud journey to the next level?
        </h2>
        <p className="text-lg mb-6">
          Contact us today and let CloudSat transform your digital infrastructure.
        </p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
          Contact Us
        </button>
      </section>
    </div>
  );
};

export default About;
