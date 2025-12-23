import React from "react";

export default function Order() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex max-lg:flex-col gap-8 lg:gap-12">
          <div className="lg:flex-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <div className="mb-10">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  Оформление заказа
                </h1>
                <p className="text-gray-500">
                  Заполните данные для доставки и оплаты
                </p>
              </div>

              <form className="space-y-10">
                <div>
                  <div className="flex items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">
                      Данные для доставки
                    </h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Имя
                      </label>
                      <input 
                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 outline-none"
                        placeholder="Введите имя"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Фамилия
                      </label>
                      <input 
                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 outline-none"
                        placeholder="Введите фамилию"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Телефон
                      </label>
                      <input 
                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 outline-none"
                        placeholder="+7 (___) ___-__-__"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Город
                      </label>
                      <input 
                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 outline-none"
                        placeholder="Выберите город"
                      />
                    </div>
                  </div>
                  
                  <div className="mt-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Адрес доставки
                    </label>
                    <input 
                      className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 outline-none"
                      placeholder="Улица, дом, квартира"
                    />
                  </div>

                  <div className="mt-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Карта доставки</h3>
                    <div className="h-72 md:h-80 rounded-xl overflow-hidden border-2 border-gray-100 shadow-sm">
                      <iframe
                        title="map"
                        src="https://www.google.com/maps?q=Almaty&output=embed"
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="lg:w-96">
            <div className="bg-white rounded-2xl shadow-lg sticky top-8 overflow-hidden">
              <div className="p-6 md:p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Ваш заказ
                </h2>

                <div className="space-y-5">
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-20 h-20 flex items-center justify-center bg-white rounded-lg shadow-sm">
                      <img
                        src="https://readymadeui.com/images/black-sweaters-1.webp"
                        className="w-16 h-16 object-contain"
                        alt="Black Sweater"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">Black Sweater</h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-gray-500">Количество: 1</span>
                        <span className="font-semibold text-gray-900">$40.00</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="my-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Стоимость товаров</span>
                      <span className="font-medium">$40.00</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Доставка</span>
                      <span className="font-medium">$5.00</span>
                    </div>
                    <div className="flex items-center justify-between text-lg font-semibold pt-4 border-t border-gray-200">
                      <span className="text-gray-900">Итого</span>
                      <span className="text-green-600 text-xl">$45.00</span>
                    </div>
                  </div>
                </div>

                <button className="w-full py-4 bg-gradient-to-r from-green-600 to-indigo-600 hover:from-green-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                  Подтвердить заказ
                </button>
                
                <div className="mt-6 text-center">
                  <p className="text-xs text-gray-500">
                    Купить
                  </p>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-gray-50 to-green-50 p-6 border-t border-gray-100">
                <div className="flex items-center">
                  <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm mr-4">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Нужна помощь?</p>
                    <p className="text-sm text-gray-600">Звоните: +7 777 777 77-77</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}