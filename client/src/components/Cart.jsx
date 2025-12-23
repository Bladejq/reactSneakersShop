import React, { useEffect, useState } from "react";
import { HiX } from "react-icons/hi";
import boxImg from "../img/icon/box.svg";
import { Link } from "react-router-dom";

export default function Cart({ isOpen, onClose }) {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    if (isOpen) {
      const stored = JSON.parse(localStorage.getItem("cartItems") || "[]");
      setCartItems(stored);
    }
  }, [isOpen]);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const increase = (id) => {
    setCartItems(
      cartItems.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
    );
  };

  const decrease = (id) => {
    setCartItems(
      cartItems
        .map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black opacity-50" onClick={onClose}></div>

      <div className="relative w-full sm:w-96 bg-white h-full p-6 shadow-xl overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Корзина</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <HiX size={28} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center gap-4 p-6">
            <img src={boxImg} alt="Корзина пуста" className="w-32 h-32 object-contain" />
            <p className="text-black text-xl font-semibold">Корзина пустая</p>
            <p className="text-gray-600 text-md max-w-xs">
              Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ.
            </p>
            <button
              onClick={() => window.location.href = "/"}
              className="mt-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Вернуться на главную страницу
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-center border-b pb-2">
                <div className="flex items-center gap-3">
                  <img src={item.thumbnail} alt={item.title} className="w-12 h-12 object-contain rounded" />
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-gray-500">
                      {item.price} × {item.quantity} = {item.price * item.quantity} тенге
                    </p>
                    <div className="flex gap-2 mt-1">
                      <button onClick={() => decrease(item.id)} className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300">-</button>
                      <button onClick={() => increase(item.id)} className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300">+</button>
                    </div>
                  </div>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-red-500 font-bold hover:text-red-700 transition">×</button>
              </div>
            ))}
            <div className="mt-6">
              <p className="font-semibold text-lg">Итого: {totalPrice} тенге</p>
              <Link to="/order">
                <button className="w-full mt-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                  Оплатить
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
