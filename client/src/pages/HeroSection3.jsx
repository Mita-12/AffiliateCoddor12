import React from "react";

const boxes = [
  {
    image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600",
    title: "Code Snippet Library",
    desc: "Access reusable code snippets for JavaScript, Python, and more.",
  },
  {
    image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600",
    title: "Frontend Components",
    desc: "A curated list of beautiful, functional UI components.",
  },
  {
    image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600",
    title: "API Integrations",
    desc: "Easily connect to public APIs and streamline development.",
  },
  {
    image: "https://images.pexels.com/photos/4974914/pexels-photo-4974914.jpeg?auto=compress&cs=tinysrgb&w=600",
    title: "Starter Templates",
    desc: "Jumpstart your projects with modern boilerplates.",
  },
];

const HeroSectionCustom = () => (
  <>
   <h3 className="text-2xl text-center mt-3 font-semibold text-blue-800 animate__animated  animate__heartBeat">
  Featured on Coddor
</h3>

    <div className="flex flex-col md:flex-row gap-10 px-4 py-12 bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Left: First 2 boxes in a grid */}
      <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {boxes.slice(0, 2).map((box, idx) => (
          <div
            key={idx}
            className="flex items-center bg-white shadow-lg rounded-2xl p-5 gap-5 border border-blue-100 hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <img
              src={box.image}
              alt={box.title}
              className="w-20 h-20 rounded-xl object-cover border-4 border-blue-200 shadow"
            />
            <div>
              <div className="font-bold text-lg text-blue-700">{box.title}</div>
              <div className="text-gray-500 text-base font-medium">{box.desc}</div>
            </div>
          </div>
        ))}
      </div>
      {/* Right: Remaining boxes (no container) */}
      <div className="w-full md:w-1/2 flex flex-col gap-6">
        {boxes.slice(2).map((box, idx) => (
          <div
            key={idx}
            className="flex items-center bg-white shadow-lg rounded-2xl p-5 gap-5 border border-blue-100 hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <img
              src={box.image}
              alt={box.title}
              className="w-20 h-20 rounded-xl object-cover border-4 border-blue-200 shadow"
            />
            <div>
              <div className="font-bold text-lg text-blue-700">{box.title}</div>
              <div className="text-gray-500 text-base font-medium">{box.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </>
);

export default HeroSectionCustom;
