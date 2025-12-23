import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaEnvelope, 
  FaLock, 
  FaSignInAlt, 
} from 'react-icons/fa';
import { 
  HiOutlineMail,
  HiOutlineKey,
  HiOutlineEye,
  HiOutlineEyeOff,
  HiOutlineLogin,
  HiOutlineArrowRight
} from 'react-icons/hi';

export default function Login() {
    const [credentials, setCredentials] = useState({
        email: '',
        password: ''
    });
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };

    const submitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            console.log('Login attempt:', credentials);
            await new Promise(resolve => setTimeout(resolve, 1500));
            
        } catch (err) {
            setError('Неверный email или пароль');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="absolute top-10 right-10 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                <div className="absolute bottom-10 left-10 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

                <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-green-100 transform transition-all duration-500 hover:shadow-3xl">
                    <div className="bg-gradient-to-r from-green-600 to-green-600 p-8 text-white">
                        <div className="flex items-center justify-center mb-2">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-3 animate-pulse">
                                <FaSignInAlt className="w-6 h-6" />
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight">Добро пожаловать</h1>
                        </div>
                        <p className="text-center text-green-100">Войдите в свой аккаунт</p>
                    </div>

                    <form className="space-y-6 p-8" onSubmit={submitForm}>
                        <div className="space-y-2">
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                                <span className="flex items-center gap-2">
                                    <HiOutlineMail className="w-4 h-4 text-green-600" />
                                    Электронная почта
                                </span>
                            </label>
                            <div className="relative group">
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="example@domain.com"
                                    className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-300 group-hover:border-green-300"
                                    required
                                    disabled={loading}
                                    value={credentials.email}
                                    onChange={(e) =>
                                        setCredentials({ ...credentials, email: e.target.value })
                                    }
                                />
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-green-500 transition-colors duration-300">
                                    <FaEnvelope className="w-5 h-5" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                                    <span className="flex items-center gap-2">
                                        <HiOutlineKey className="w-4 h-4 text-green-600" />
                                        Пароль
                                    </span>
                                </label>
                                <Link 
                                    to="/" 
                                    className="text-sm text-green-600 hover:text-green-800 hover:underline transition-colors duration-300 flex items-center gap-1"
                                >
                                    Забыли пароль?
                                </Link>
                            </div>
                            <div className="relative group">
                                <input
                                    type={passwordVisible ? "text" : "password"}
                                    id="password"
                                    placeholder="Введите ваш пароль"
                                    className="w-full p-4 pl-12 pr-12 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-300 group-hover:border-green-300"
                                    required
                                    disabled={loading}
                                    value={credentials.password}
                                    onChange={(e) =>
                                        setCredentials({ ...credentials, password: e.target.value })
                                    }
                                />
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-green-500 transition-colors duration-300">
                                    <FaLock className="w-5 h-5" />
                                </div>
                                <button
                                    type="button"
                                    onClick={togglePasswordVisibility}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-green-600 transition-colors duration-300"
                                    aria-label={passwordVisible ? "Скрыть пароль" : "Показать пароль"}
                                >
                                    {passwordVisible ? (
                                        <HiOutlineEyeOff className="w-5 h-5" />
                                    ) : (
                                        <HiOutlineEye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        className="sr-only"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                    />
                                    <div className={`w-5 h-5 border-2 rounded-md flex items-center justify-center transition-all duration-300 group-hover:border-green-500 ${
                                        rememberMe 
                                            ? 'bg-green-600 border-green-600' 
                                            : 'bg-gray-100 border-gray-300'
                                    }`}>
                                        {rememberMe && (
                                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </div>
                                </div>
                                <span className="text-gray-700 text-sm">Запомнить меня</span>
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full p-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-green-300 ${
                                loading
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-green-600 to-green-600 text-white hover:from-green-700 hover:to-green-700 shadow-lg hover:shadow-xl'
                            }`}
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Вход...
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    Войти
                                    <HiOutlineLogin className="w-5 h-5" />
                                </span>
                            )}
                        </button>

                        {error && (
                            <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl animate-shake">
                                <svg className="w-6 h-6 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p className="text-red-700 font-medium">{error}</p>
                            </div>
                        )}

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300"></div>
                            </div>
                        </div>

                        <div className="text-center pt-6 border-t border-gray-200">
                            <p className="text-gray-600">
                                Еще нет аккаунта?{" "}
                                <Link 
                                    to="/sign-up" 
                                    className="text-green-600 hover:text-green-800 font-semibold hover:underline transition-colors duration-300 inline-flex items-center gap-1 group"
                                >
                                    Зарегистрироваться
                                    <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </p>
                        </div>
                    </form>


                </div>
            </div>
        </div>
    );
}