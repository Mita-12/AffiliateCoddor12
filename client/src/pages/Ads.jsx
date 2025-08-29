import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";

export default function ImageCycler() {
  const navigate = useNavigate()
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    "https://as1.ftcdn.net/v2/jpg/02/91/54/72/1000_F_291547260_kDZRT9iZ8q9ysunXIBO5oEsR9V5ZpyYP.jpg",
    "https://images.pexels.com/photos/4385547/pexels-photo-4385547.jpeg?auto=compress&cs=tinysrgb&w=600",
    "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=600" ,
    "https://static.vecteezy.com/system/resources/previews/005/734/824/original/programming-code-icon-3d-low-polygonal-abstract-programming-code-symbol-in-hand-coding-or-hacker-background-development-and-software-concept-illustration-vector.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change to 60000 for 1 minute

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="w-full max-w-2xl mx-auto flex  border-blue-950 rounded-xl px-2 py-4 shadow-lg bg-white">
      <img
        src={images[currentImageIndex]}
        alt="Google Ads"
        className="w-[60%] max-w-full h-90 rounded-xl object-cover transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl"
      />
      <div className="p-5 flex flex-col justify-between">
        <div className="px-3 text-md mb-4">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore itaque vel doloribus? Perferendis officia sed dolore maxime asperiores iste minima.
        </div>
        <Button
          className="bg-blue-600 text-white cursor-pointer text-center"
          onClick={() => navigate('/aboutus')} >
          View More
        </Button>
      </div>
    </div>
  );
}
