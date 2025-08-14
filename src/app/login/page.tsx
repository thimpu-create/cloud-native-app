"use client";

import { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Login attempt:\nUsername: ${username}\nPassword: ${password}`);
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-gradient-to-b from-sky-100 via-white to-sky-50 relative overflow-hidden">
      {/* Floating cloud blobs */}
      <div className="absolute top-10 left-[-100px] w-64 h-64 bg-white/40 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-[-100px] w-64 h-64 bg-white/40 rounded-full blur-3xl animate-pulse" />

      <form
        onSubmit={handleLogin}
        className="relative z-10 bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-xl w-96 border border-white/30"
      >
        <h2 className="text-3xl font-extrabold text-center text-sky-600 mb-6">
          ☁ Login
        </h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-4 p-3 rounded-lg border border-gray-300 focus:border-sky-400 focus:ring focus:ring-sky-200 outline-none transition"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 p-3 rounded-lg border border-gray-300 focus:border-sky-400 focus:ring focus:ring-sky-200 outline-none transition"
        />

        <button
          type="submit"
          className="w-full bg-sky-500 text-white p-3 rounded-lg font-semibold shadow-md hover:bg-sky-600 transition-all hover:shadow-lg"
        >
          Login
        </button>

        <p className="mt-4 text-sm text-center text-gray-500">
          Don’t have an account?{" "}
          <a href="/signup" className="text-sky-600 hover:underline">
            Sign up
          </a>
        </p>
      </form>
    </div>
  );
}
