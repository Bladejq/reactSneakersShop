import React from "react";

export default function Preloader() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}
