"use client";

import { useState, useEffect } from "react";

interface Photo {
  id: number;
  url: string;
  alt: string;
}

export default function HomePage() {
  const [photos, setPhotos] = useState<Photo[]>([]);

  useEffect(() => {
    // Simulate fetching from an API
    setPhotos([
      { id: 1, url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb", alt: "Nature" },
      { id: 2, url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29", alt: "City" },
      { id: 3, url: "https://images.unsplash.com/photo-1493558103817-58b2924bce98", alt: "Beach" },
      { id: 4, url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", alt: "Mountain" },
      { id: 5, url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", alt: "Forest" },
      { id: 6, url: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0", alt: "River" },
    ]);
  }, []);

  return (
    <div className="p-6  min-h-screen">
      <h1 className="text-3xl font-bold text-sky-700 mb-6">Your Photos</h1>

      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="relative overflow-hidden rounded-xl shadow hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={photo.url}
              alt={photo.alt}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
