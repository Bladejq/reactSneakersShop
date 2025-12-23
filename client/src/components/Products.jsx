import React from "react";
import {
  AiOutlineHeart,
  AiFillHeart,
  AiOutlinePlus,
  AiOutlineCheck,
} from "react-icons/ai";

export default function Products({
  products,
  cartItems,
  bookmarks,
  toggleBookmark,
  addToCart,
}) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => {
        const inCart = cartItems.find((item) => item.id === product.id);
        const inBookmark = bookmarks.find((item) => item.id === product.id);

        return (
          <div
            key={product.id}
            className="bg-white rounded-3xl shadow-md p-4 relative flex flex-col hover:-translate-y-1 transition"
          >
            <button
              onClick={() => toggleBookmark(product)}
              className="absolute top-3 left-3 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center transition hover:bg-gray-200"
            >
              {inBookmark ? (
                <AiFillHeart className="text-green-500 text-lg" />
              ) : (
                <AiOutlineHeart className="text-gray-400 hover:text-red-500 text-lg" />
              )}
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
                className={`w-9 h-9 flex items-center justify-center rounded-xl border transition ${
                  inCart
                    ? "bg-green-500 text-white border-green-500"
                    : "border-gray-300 hover:bg-gray-100"
                }`}
              >
                {inCart ? (
                  <AiOutlineCheck className="text-lg" />
                ) : (
                  <AiOutlinePlus className="text-lg" />
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
