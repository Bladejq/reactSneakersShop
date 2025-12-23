import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import banner from "../img/banner/banner.png";
import Preloader from "../components/Preloader";
import Cart from "../components/Cart";
import Products from "../components/Products";

export default function Home() {
  const [bannerLoading, setBannerLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cartItems") || "[]")
  );

  const [bookmarks, setBookmarks] = useState(
    JSON.parse(localStorage.getItem("bookmarks") || "[]")
  );

  // Banner preload
  useEffect(() => {
    const img = new Image();
    img.src = banner;
    img.onload = () => setBannerLoading(false);
  }, []);

  // Load products
  useEffect(() => {
    fetch("https://dummyjson.com/products/")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setProductsLoading(false);
      });
  }, []);

  // Search filter
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  // Add to cart
  const addToCart = (product) => {
    let cart = [...cartItems];
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      cart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cartItems", JSON.stringify(cart));
    setCartItems(cart);
    setCartOpen(true);
  };

  // Toggle bookmark
  const toggleBookmark = (product) => {
    let bm = [...bookmarks];

    if (bm.find((item) => item.id === product.id)) {
      bm = bm.filter((item) => item.id !== product.id);
    } else {
      bm.push(product);
    }

    localStorage.setItem("bookmarks", JSON.stringify(bm));
    setBookmarks(bm);
  };

  if (bannerLoading) return <Preloader />;

  return (
    <div className="max-w-6xl mx-auto mt-6 px-4 relative bg-white pb-16">

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
        pagination={{ el: ".swiper-pagination", clickable: true }}
        autoplay={{ delay: 3000 }}
        loop
        className="rounded-3xl overflow-hidden shadow-lg"
      >
        <SwiperSlide>
          <div
            className="relative flex items-center p-10 min-h-[380px] md:min-h-[480px] bg-no-repeat bg-center bg-cover"
            style={{ backgroundImage: `url(${banner})` }}
          >
            <div className="max-w-md text-black space-y-4">
              <h1 className="text-4xl font-bold">
                Stan Smith, <br />
                <span className="text-green-600">Forever!</span>
              </h1>

              <button className="px-7 py-3 bg-green-600 text-white rounded-full text-lg hover:bg-green-700 transition shadow-md">
                КУПИТЬ
              </button>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      <div className="swiper-pagination mt-4"></div>

      <button className="custom-prev absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-md text-2xl">
        ‹
      </button>
      <button className="custom-next absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-md text-2xl">
        ›
      </button>

      <div className="flex justify-between items-center mt-10 mb-4">
        <h1 className="text-2xl md:text-3xl font-bold">Все кроссовки</h1>

        <input
          type="text"
          placeholder="Поиск..."
          className="p-3 rounded-xl bg-gray-100 border text-gray-800 focus:ring-2 focus:ring-gray-300 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {productsLoading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-3xl animate-pulse shadow"
            >
              <div className="h-36 bg-gray-200 rounded-xl mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      )}

      {!productsLoading && (
        <Products
          products={filtered}
          cartItems={cartItems}
          bookmarks={bookmarks}
          toggleBookmark={toggleBookmark}
          addToCart={addToCart}
        />
      )}

      {!productsLoading && filtered.length === 0 && (
        <p className="text-center text-gray-500 mt-10 text-lg">
          Ничего не найдено...
        </p>
      )}

      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        setCartItems={setCartItems}
      />
    </div>
  );
}
