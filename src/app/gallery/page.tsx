"use client";

import { useState, useEffect } from "react";

export default function GalleryPage() {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    setImages([
      "https://via.placeholder.com/150",
      "https://via.placeholder.com/200"
    ]);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Gallery</h1>
      <div className="grid grid-cols-3 gap-4">
        {images.map((url, index) => (
          <img key={index} src={url} alt={`Image ${index}`} className="rounded shadow" />
        ))}
      </div>
    </div>
  );
}
