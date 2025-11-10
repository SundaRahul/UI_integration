import React, { useState } from "react";

export default function ImageSlideshow() {
  const images = [
    "https://via.placeholder.com/400x200?text=Image+1",
    "https://via.placeholder.com/400x200?text=Image+2",
    "https://via.placeholder.com/400x200?text=Image+3",
  ];
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % images.length);
  const prev = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <div className="p-4 border rounded-lg shadow bg-white text-center">
      <h2 className="text-xl font-semibold mb-3">Image Slideshow</h2>
      <img src={images[index]} alt="slideshow" className="mx-auto rounded" />
      <div className="mt-3 space-x-3">
        <button onClick={prev} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
          Previous
        </button>
        <button onClick={next} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
          Next
        </button>
      </div>
    </div>
  );
}
