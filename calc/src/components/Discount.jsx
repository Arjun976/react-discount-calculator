import React, { useState, useEffect } from 'react';

function Discount() {
  const [originalPrice, setOriginalPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [finalPrice, setFinalPrice] = useState(null);

  useEffect(() => {
    const price = parseFloat(originalPrice);
    const discountPercent = parseFloat(discount);
    if (!isNaN(price) && !isNaN(discountPercent) && discountPercent >= 0 && discountPercent <= 100) {
      const final = price - (price * discountPercent) / 100;
      setFinalPrice(final.toFixed(2));
    } else {
      setFinalPrice(null);
    }
  }, [originalPrice, discount]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-100 p-4">
    <div className="bg-sky-300 p-6 rounded-lg shadow-lg w-full max-w-md">
      <h1 className="text-2xl font-bold text-center mb-6">Discount Calculator</h1>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Original Price ($):</label>
        <input
          type="number"
          value={originalPrice}
          onChange={(e) => setOriginalPrice(e.target.value)}
          className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter original price"
          min="0"
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Discount (%):</label>
        <input
          type="number"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter discount percentage"
          min="0"
          max="100"
        />
      </div>
      {finalPrice !== null && (
        <div className="mt-6 text-center">
          <p className="text-lg font-semibold">
            Final Price: <span className="text-green-600">${finalPrice}</span>
          </p>
        </div>
      )}
    </div>
  </div>

  );
}

export default Discount;