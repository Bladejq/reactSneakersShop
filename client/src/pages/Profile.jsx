import React, { useState } from "react";
import {
    HiOutlineMail,
    HiOutlinePhone,
    HiOutlineHome,
    HiOutlineKey,
    HiOutlineUser,
    HiOutlineCamera,
    HiOutlinePencilAlt,
    HiOutlineCheck,
    HiOutlineX,
    HiOutlineLockClosed,
    HiOutlineSave,
    HiOutlineShieldCheck,
    HiOutlineCalendar
} from "react-icons/hi";

export default function Profile() {
    const [avatar, setAvatar] = useState(null);
    const [firstName] = useState("Нурназ");
    const [lastName] = useState("Шерхан");
    const [email, setEmail] = useState("user@example.com");
    const [phone, setPhone] = useState("+7 776 777 77 59");
    const [address, setAddress] = useState("Аддресс");

    const [editingField, setEditingField] = useState(null);
    const [tempValue, setTempValue] = useState("");

    const [passwordOpen, setPasswordOpen] = useState(false);
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");

    function handleAvatarChange(e) {
        const file = e.target.files[0];
        if (file) setAvatar(URL.createObjectURL(file));
    }

    function openEdit(field, value) {
        setEditingField(field);
        setTempValue(value);
    }

    function saveEdit() {
        if (editingField === "email") setEmail(tempValue);
        if (editingField === "phone") setPhone(tempValue);
        if (editingField === "address") setAddress(tempValue);
        setEditingField(null);
    }

    function changePassword() {
        if (!oldPassword || !newPassword || !repeatPassword) {
            setPasswordError("Заполните все поля");
            return;
        }

        if (newPassword.length < 6) {
            setPasswordError("Пароль должен быть минимум 6 символов");
            return;
        }

        if (newPassword !== repeatPassword) {
            setPasswordError("Пароли не совпадают");
            return;
        }

        alert("Пароль успешно изменён");

        setOldPassword("");
        setNewPassword("");
        setRepeatPassword("");
        setPasswordError("");
        setPasswordOpen(false);
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="relative">
                            <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-gray-100">
                                {avatar ? (
                                    <img
                                        src={avatar}
                                        alt="Аватар пользователя"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="h-full flex items-center justify-center text-4xl">
                                        <HiOutlineUser className="w-16 h-16 text-gray-400" />
                                    </div>
                                )}
                            </div>

                            <label className="absolute bottom-2 right-2 bg-white text-gray-700 p-3 rounded-xl shadow-md cursor-pointer hover:bg-gray-50 transition-all duration-200 border border-gray-200">
                                <input
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleAvatarChange}
                                />
                                <HiOutlineCamera className="w-5 h-5" />
                            </label>
                        </div>

                        <div className="text-center md:text-left flex-1">
                            <h1 className="text-3xl font-bold text-gray-900 mb-3">{firstName} {lastName}</h1>
                            <p className="text-gray-600 text-lg mb-4">Редактирование профиля</p>

                            <div className="flex items-center justify-center md:justify-start gap-6 text-sm">
                                <div className="flex items-center gap-2 text-gray-500">
                                    <HiOutlineCalendar className="w-4 h-4" />
                                    <span>На сайте с 2023</span>
                                </div>
                                <div className="flex items-center gap-2 text-green-600">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span>Активный</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                                    <HiOutlineUser className="w-4 h-4 text-blue-600" />
                                </div>
                                Личная информация
                            </h3>

                            <div className="space-y-4">
                                <Field
                                    title="Email"
                                    value={email}
                                    color="blue"
                                    onEdit={() => openEdit("email", email)}
                                    icon={<HiOutlineMail className="w-5 h-5" />}
                                />
                                <Field
                                    title="Телефон"
                                    value={phone}
                                    color="green"
                                    onEdit={() => openEdit("phone", phone)}
                                    icon={<HiOutlinePhone className="w-5 h-5" />}
                                />
                                <Field
                                    title="Адрес доставки"
                                    value={address}
                                    color="purple"
                                    onEdit={() => openEdit("address", address)}
                                    icon={<HiOutlineHome className="w-5 h-5" />}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
                                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                                    <HiOutlineShieldCheck className="w-4 h-4 text-green-600" />
                                </div>
                                Безопасность
                            </h3>

                            <div className="space-y-4">
                                <button
                                    onClick={() => setPasswordOpen(true)}
                                    className="w-full bg-white text-gray-700 py-3 px-4 rounded-xl font-medium hover:bg-gray-50 transition-all duration-200 border border-gray-200 hover:border-gray-300 flex items-center justify-center gap-3 group"
                                >
                                    <HiOutlineLockClosed className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                                    Сменить пароль
                                </button>

                                <button
                                    onClick={() => alert("Профиль сохранён")}
                                    className="w-full bg-gray-900 text-white py-3 px-4 rounded-xl font-medium hover:bg-gray-800 transition-all duration-200 flex items-center justify-center gap-3 group"
                                >
                                    <HiOutlineSave className="w-5 h-5" />
                                    Сохранить изменения
                                </button>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Статистика</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-4 bg-blue-50 rounded-xl">
                                    <div className="text-2xl font-bold text-gray-900">12</div>
                                    <div className="text-sm text-gray-600">Заказов</div>
                                </div>
                                <div className="text-center p-4 bg-green-50 rounded-xl">
                                    <div className="text-2xl font-bold text-gray-900">2</div>
                                    <div className="text-sm text-gray-600">Бонуса</div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {editingField && (
                <Modal
                    title={
                        <div className="flex items-center gap-3">
                            <HiOutlinePencilAlt className="w-5 h-5 text-gray-600" />
                            {editingField === "email" && "Редактирование email"}
                            {editingField === "phone" && "Редактирование телефона"}
                            {editingField === "address" && "Редактирование адреса"}
                        </div>
                    }
                    onClose={() => setEditingField(null)}
                >
                    <input
                        value={tempValue}
                        onChange={e => setTempValue(e.target.value)}
                        className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-gray-300 focus:ring-2 focus:ring-gray-100 transition-all duration-200 outline-none"
                        placeholder="Введите новое значение..."
                    />

                    <div className="flex gap-3 mt-6">
                        <button
                            className="flex-1 py-3 px-6 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center gap-2"
                            onClick={() => setEditingField(null)}
                        >
                            <HiOutlineX className="w-5 h-5" />
                            Отмена
                        </button>
                        <button
                            className="flex-1 bg-gray-900 text-white py-3 px-6 rounded-xl font-medium hover:bg-gray-800 transition-all duration-200 flex items-center justify-center gap-2"
                            onClick={saveEdit}
                        >
                            <HiOutlineCheck className="w-5 h-5" />
                            Сохранить
                        </button>
                    </div>
                </Modal>
            )}

            {passwordOpen && (
                <Modal
                    title={
                        <div className="flex items-center gap-3">
                            <HiOutlineLockClosed className="w-5 h-5 text-gray-600" />
                            Смена пароля
                        </div>
                    }
                    onClose={() => setPasswordOpen(false)}
                >
                    <div className="space-y-4">
                        <div className="relative">
                            <HiOutlineLockClosed className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="password"
                                placeholder="Старый пароль"
                                value={oldPassword}
                                onChange={e => setOldPassword(e.target.value)}
                                className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-gray-300 focus:ring-2 focus:ring-gray-100 transition-all duration-200 outline-none"
                            />
                        </div>

                        <div className="relative">
                            <HiOutlineKey className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="password"
                                placeholder="Новый пароль"
                                value={newPassword}
                                onChange={e => setNewPassword(e.target.value)}
                                className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-gray-300 focus:ring-2 focus:ring-gray-100 transition-all duration-200 outline-none"
                            />
                        </div>

                        <div className="relative">
                            <HiOutlineCheck className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="password"
                                placeholder="Повторите пароль"
                                value={repeatPassword}
                                onChange={e => setRepeatPassword(e.target.value)}
                                className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-gray-300 focus:ring-2 focus:ring-gray-100 transition-all duration-200 outline-none"
                            />
                        </div>
                    </div>

                    {passwordError && (
                        <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm flex items-center gap-2">
                            <HiOutlineX className="w-4 h-4 flex-shrink-0" />
                            {passwordError}
                        </div>
                    )}

                    <div className="flex gap-3 mt-6">
                        <button
                            className="flex-1 py-3 px-6 bg-white border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center gap-2"
                            onClick={() => setPasswordOpen(false)}
                        >
                            <HiOutlineX className="w-5 h-5" />
                            Отмена
                        </button>
                        <button
                            className="flex-1 bg-gray-900 text-white py-3 px-6 rounded-xl font-medium hover:bg-gray-800 transition-all duration-200 flex items-center justify-center gap-2"
                            onClick={changePassword}
                        >
                            <HiOutlineCheck className="w-5 h-5" />
                            Изменить пароль
                        </button>
                    </div>
                </Modal>
            )}
        </div>
    );
}

/* === COMPONENTS === */

function Field({ title, value, color, onEdit, icon }) {
    // eslint-disable-next-line
    const colorStyles = {
        blue: "bg-blue-50 text-blue-700 border-blue-200",
        green: "bg-green-50 text-green-700 border-green-200",
        purple: "bg-purple-50 text-purple-700 border-purple-200",
    };

    const iconBgColors = {
        blue: "bg-blue-100",
        green: "bg-green-100",
        purple: "bg-purple-100",
    };

    return (
        <div className="flex justify-between items-center p-4 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 bg-white hover:shadow-sm group">
            <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${iconBgColors[color]} group-hover:scale-105 transition-transform duration-200`}>
                    {React.cloneElement(icon, { className: "w-5 h-5" })}
                </div>
                <div>
                    <div className="text-sm text-gray-500 font-medium">{title}</div>
                    <div className="font-semibold text-gray-900">{value}</div>
                </div>
            </div>
            <button
                onClick={onEdit}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
            >
                <HiOutlinePencilAlt className="w-4 h-4" />
            </button>
        </div>
    );
}

function Modal({ title, children, onClose }) {
    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl border border-gray-200">
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 text-gray-400 hover:text-gray-600"
                    >
                        <HiOutlineX className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );
}