'use client';

import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { login, register } from '../../store/authSlice';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const { loading, error } = useAppSelector(state => state.auth);

    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ name: '', email: '', password: '', tag: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        if (isLogin) {
            const result = await dispatch(login({ email: form.email, password: form.password }));
            if (result.meta.requestStatus === 'fulfilled') router.push('/dashboard');
        } else {
            const result = await dispatch(register(form));
            if (result.meta.requestStatus === 'fulfilled') router.push('/dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
            <div className="bg-gray-800 p-8 rounded-xl w-full max-w-md">
                <h1 className="text-white text-2xl font-bold mb-6 text-center">
                    {isLogin ? 'Вход' : 'Регистрация'}
                </h1>

                {!isLogin && (
                    <>
                        <input
                            name="name"
                            placeholder="Имя"
                            onChange={handleChange}
                            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg mb-3 outline-none"
                        />
                        <input
                            name="tag"
                            placeholder="Тег (например: johndoe)"
                            onChange={handleChange}
                            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg mb-3 outline-none"
                        />
                    </>
                )}

                <input
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg mb-3 outline-none"
                />
                <input
                    name="password"
                    type="password"
                    placeholder="Пароль"
                    onChange={handleChange}
                    className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg mb-4 outline-none"
                />

                {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
                >
                    {loading ? 'Загрузка...' : isLogin ? 'Войти' : 'Зарегистрироваться'}
                </button>

                <p
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-gray-400 text-sm text-center mt-4 cursor-pointer hover:text-white transition"
                >
                    {isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
                </p>
            </div>
        </div>
    );
}