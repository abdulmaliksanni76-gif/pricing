// PricingCard.jsx
import React from 'react';

const PricingCard = ({ title, price, features }) => {
  return (
    <div className="w-[300px] mx-auto bg-white shadow-[0_0_10px_#ccc] p-5 text-left rounded-lg">
      <h2 className="text-[22px] font-bold mb-2">{title}</h2>
      <p className="text-[18px] text-green-600 mb-4">{price}</p>

      <ul className="list-none p-0 mb-4">
        {features.map((feature, index) => (
          <li key={index} className="p-1 border-b border-gray-100">
            {feature}
          </li>
        ))}
      </ul>

      <button className="bg-blue-600 text-white py-2 px-5 border-none mt-2 w-full hover:bg-blue-800 transition-colors">
        Start Trial
      </button>
    </div>
  );
};

export default PricingCard;