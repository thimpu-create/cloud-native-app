"use client"


import { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (file) {
      console.log("Uploading:", file.name);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Upload Image</h1>
      <form onSubmit={handleUpload}>
        <input type="file" onChange={e => setFile(e.target.files?.[0] || null)} />
        <button className="ml-3 bg-green-500 text-white px-4 py-2 rounded">Upload</button>
      </form>
    </div>
  );
}