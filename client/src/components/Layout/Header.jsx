import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { LuShoppingCart } from "react-icons/lu";
import { FaRegHeart, FaRegUserCircle } from "react-icons/fa";
import logo from "../../img/logo.png";
import Cart from "../Cart";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cartItems") || "[]")
  );

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cartItems") || "[]");
    setCartItems(stored);
  }, [cartOpen]);

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <header className="bg-white text-black shadow-md relative z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between p-4 md:p-6">
        <Link to="/">
          <div className="font-bold text-2xl md:text-3xl tracking-wide flex items-center">
            <img className="w-10" src={logo} alt="logo" />
            <span className="align-middle ml-2">
              <h2 className="text-xl">React Sneakers</h2>
              <p className="text-sm text-gray-500">магазин лучших кроссовок</p>
            </span>
          </div>
        </Link>

        <div className="hidden md:flex space-x-8 font-semibold text-lg">
          <button
            onClick={() => setCartOpen(true)}
            className="flex justify-around items-center text-gray-500 hover:text-gray-800 transition-colors"
          >
            <LuShoppingCart size={18} />
            <span className="mx-2 text-lg">{cartTotal} тг.</span>
          </button>

          <Link to="/bookmarks" className="text-gray-500 hover:text-gray-800 transition-colors flex justify-around items-center">
            <FaRegHeart size={18} />
            <span className="mx-2">Закладки</span>
          </Link> 

          <Link to="/sign-in" className="text-gray-500 hover:text-gray-800 transition-colors flex justify-around items-center">
            <FaRegUserCircle size={18} />
            <span className="mx-2">Профиль</span>
          </Link> 
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none text-black">
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden px-4 pb-4 shadow-lg animate-slide-down flex flex-col gap-2">
          <button
            onClick={() => setCartOpen(true)}
            className="flex justify-around items-center text-gray-500 hover:text-gray-800 transition-colors"
          >
            <LuShoppingCart size={18} />
            <span className="mx-2 text-lg">{cartTotal} тг.</span>
          </button>

          <Link to="/bookmarks" className="text-gray-500 hover:text-gray-800 transition-colors flex justify-around items-center">
            <FaRegHeart size={18} />
            <span className="mx-2">Закладки</span>
          </Link> 

          <Link to="/sign-in" className="text-gray-500 hover:text-gray-800 transition-colors flex justify-around items-center">
            <FaRegUserCircle size={18} />
            <span className="mx-2">Профиль</span>
          </Link> 
        </div>
      )}

      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} setCartItems={setCartItems} />

      <style>
        {`
          @keyframes slide-down {
            0% { opacity: 0; transform: translateY(-10px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-slide-down {
            animation: slide-down 0.3s ease-out forwards;
          }
        `}
      </style>
    </header>
  );
}
