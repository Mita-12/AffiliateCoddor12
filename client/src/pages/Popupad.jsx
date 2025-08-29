import React, { useEffect, useState } from "react";

const PopupAd = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 30000); // Hide after 30 seconds

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-300 shadow-lg rounded-lg p-4 z-50 max-w-xs animate-fadeIn">
      <h4 className="text-lg font-bold text-gray-800 mb-2">🎉 Special Offer!</h4>
      <p className="text-sm text-gray-600">
        Save 40% on all premium website templates today only!
      </p>
      <button
        onClick={() => setVisible(false)}
        className="mt-3 text-sm text-blue-600 hover:underline"
      >
        Dismiss
      </button>
    </div>
  );
};

export default PopupAd;
