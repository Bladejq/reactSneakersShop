import React, { useState, useEffect } from "react";
import Cart from "../components/Cart";
import { FaHeart, FaPlus, FaCheck } from "react-icons/fa";
import Sad from './../img/icon/sad.png'
import { HiArrowLeft } from "react-icons/hi";

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [added, setAdded] = useState([]);

  useEffect(() => {
    setBookmarks(JSON.parse(localStorage.getItem("bookmarks") || "[]"));
  }, []);

  const removeBookmark = (id) => {
    const updated = bookmarks.filter((item) => item.id !== id);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
    setBookmarks(updated);
  };

  const addToCart = (product) => {
    setAdded((prev) => [...prev, product.id]);
    setCartOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto mt-6 px-4 pb-16">
      <h1 className="text-2xl md:text-3xl font-bold mt-12 mb-6">Мои закладки</h1>

      {bookmarks.length === 0 && (
        <div className="flex flex-col items-center justify-center text-center min-h-[60vh]">
          <img src={Sad} alt="sad" className="mb-4 w-20 opacity-80" />

          <h2 className="text-gray-800 text-2xl md:text-3xl font-bold mb-2">
            Закладок нет
          </h2>

          <p className="text-gray-500 mb-6">
            У вас пока нет закладок.
          </p>

          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition"
          >
            <HiArrowLeft size={18} />
            Вернуться назад
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {bookmarks.map((product) => {
          const isAdded = added.includes(product.id);

          return (
            <div
              key={product.id}
              className="bg-white rounded-3xl shadow-md p-4 relative flex flex-col"
            >
              <button
                onClick={() => removeBookmark(product.id)}
                className="absolute top-3 left-3 w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-500 hover:bg-pink-200 transition"
                title="Убрать из закладок"
              >
                <FaHeart size={14} />
              </button>

              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-36 object-contain mb-3"
              />

              <h2 className="text-sm text-gray-800 leading-snug line-clamp-2 mb-2">
                {product.title}
              </h2>

              <span className="text-xs text-gray-400 uppercase">Цена:</span>

              <div className="flex justify-between items-center mt-1">
                <span className="font-bold text-base">
                  {product.price.toLocaleString()} тг.
                </span>

                <button
                  onClick={() => addToCart(product)}
                  className={`w-9 h-9 flex items-center justify-center rounded-xl border transition ${isAdded
                    ? "bg-green-500 text-white border-green-500"
                    : "border-gray-300 hover:bg-gray-100"
                    }`}
                  title={isAdded ? "Добавлено" : "Добавить в корзину"}
                >
                  {isAdded ? <FaCheck size={14} /> : <FaPlus size={14} />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
