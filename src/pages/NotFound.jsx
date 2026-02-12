import React from "react";
import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center  px-4">
      <div className="flex flex-col items-center animate-fadeIn">
        <AlertTriangle className="w-20 h-20 text-red-500 mb-4 animate-pulse" />
        <h1 className="text-4xl font-bold  mb-2 text-white">404 - Page Not Found</h1>
        <p className="text-gray-600 text-lg max-w-md text-center mb-6">Oops! The page you're looking for doesn’t exist or may have been moved.</p>
        <Link to="/" className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition-all">Go Back Home</Link>
      </div>
    </div>
  );
}
