'use client';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchDeeds, createDeed, updateDeed, deleteDeed, fetchUserDeeds } from '../../store/deedsSlice';
import { logout } from '../../store/authSlice';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const API = 'http://localhost:3000';

export default function DashboardPage() {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const { token, user } = useAppSelector(state => state.auth);
    const { items, friendDeeds } = useAppSelector(state => state.deeds);

    const [newDeed, setNewDeed] = useState({ title: '', description: '' });
    const [editingDeed, setEditingDeed] = useState<any>(null);
    const [friendTag, setFriendTag] = useState('');
    const [friendInfo, setFriendInfo] = useState<any>(null);
    const [friendError, setFriendError] = useState('');

    // Если не авторизован — редирект на /auth
    useEffect(() => {
        if (!token) {
            router.push('/auth');
            return;
        }
        dispatch(fetchDeeds());
    }, [token]);

    const handleCreateDeed = async () => {
        if (!newDeed.title) return;
        await dispatch(createDeed(newDeed));
        setNewDeed({ title: '', description: '' });
    };

    const handleUpdateDeed = async () => {
        if (!editingDeed) return;
        await dispatch(updateDeed({ id: editingDeed._id, title: editingDeed.title, description: editingDeed.description }));
        setEditingDeed(null);
    };

    const handleDeleteDeed = async (id: string) => {
        await dispatch(deleteDeed(id));
    };

    const handleFindFriend = async () => {
        setFriendError('');
        setFriendInfo(null);
        try {
            const res = await axios.get(`${API}/users/tag/${friendTag}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setFriendInfo(res.data);
            await dispatch(fetchUserDeeds(res.data._id));
        } catch {
            setFriendError('Пользователь не найден');
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        router.push('/auth');
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-6">
            {/* Шапка */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold">Добрые дела</h1>
                <div className="flex items-center gap-4">
                    <span className="text-gray-400">@{user?.tag}</span>
                    <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition">
                        Выйти
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Левая колонка — мои дела */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Мои дела</h2>

                    {/* Форма добавления */}
                    <div className="bg-gray-800 p-4 rounded-xl mb-4">
                        <input
                            placeholder="Название дела"
                            value={newDeed.title}
                            onChange={e => setNewDeed({ ...newDeed, title: e.target.value })}
                            className="w-full bg-gray-700 px-4 py-2 rounded-lg mb-2 outline-none"
                        />
                        <input
                            placeholder="Описание (необязательно)"
                            value={newDeed.description}
                            onChange={e => setNewDeed({ ...newDeed, description: e.target.value })}
                            className="w-full bg-gray-700 px-4 py-2 rounded-lg mb-3 outline-none"
                        />
                        <button
                            onClick={handleCreateDeed}
                            className="w-full bg-green-600 hover:bg-green-700 py-2 rounded-lg transition font-semibold"
                        >
                            Добавить дело
                        </button>
                    </div>

                    {/* Список дел */}
                    {items.length === 0 && <p className="text-gray-500">Пока нет дел. Добавьте первое!</p>}
                    {items.map(deed => (
                        <div key={deed._id} className="bg-gray-800 p-4 rounded-xl mb-3">
                            {editingDeed?._id === deed._id ? (
                                <>
                                    <input
                                        value={editingDeed.title}
                                        onChange={e => setEditingDeed({ ...editingDeed, title: e.target.value })}
                                        className="w-full bg-gray-700 px-3 py-2 rounded-lg mb-2 outline-none"
                                    />
                                    <input
                                        value={editingDeed.description}
                                        onChange={e => setEditingDeed({ ...editingDeed, description: e.target.value })}
                                        className="w-full bg-gray-700 px-3 py-2 rounded-lg mb-2 outline-none"
                                    />
                                    <div className="flex gap-2">
                                        <button onClick={handleUpdateDeed} className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded-lg transition">
                                            Сохранить
                                        </button>
                                        <button onClick={() => setEditingDeed(null)} className="bg-gray-600 hover:bg-gray-700 px-4 py-1 rounded-lg transition">
                                            Отмена
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <p className="font-semibold">{deed.title}</p>
                                    {deed.description && <p className="text-gray-400 text-sm mt-1">{deed.description}</p>}
                                    <div className="flex gap-2 mt-3">
                                        <button onClick={() => setEditingDeed(deed)} className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded-lg text-sm transition">
                                            Редактировать
                                        </button>
                                        <button onClick={() => handleDeleteDeed(deed._id)} className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm transition">
                                            Удалить
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>

                {/* Правая колонка — поиск друга */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">Найти друга</h2>
                    <div className="bg-gray-800 p-4 rounded-xl mb-4">
                        <input
                            placeholder="Введите тег пользователя"
                            value={friendTag}
                            onChange={e => setFriendTag(e.target.value)}
                            className="w-full bg-gray-700 px-4 py-2 rounded-lg mb-3 outline-none"
                        />
                        <button
                            onClick={handleFindFriend}
                            className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg transition font-semibold"
                        >
                            Найти
                        </button>
                        {friendError && <p className="text-red-400 text-sm mt-2">{friendError}</p>}
                    </div>

                    {friendInfo && (
                        <>
                            <div className="bg-gray-800 p-4 rounded-xl mb-4">
                                <p className="font-semibold">{friendInfo.name}</p>
                                <p className="text-gray-400 text-sm">@{friendInfo.tag}</p>
                            </div>
                            <h3 className="text-lg font-semibold mb-3">Дела {friendInfo.name}:</h3>
                            {friendDeeds.length === 0 && <p className="text-gray-500">У пользователя пока нет дел</p>}
                            {friendDeeds.map(deed => (
                                <div key={deed._id} className="bg-gray-800 p-4 rounded-xl mb-3">
                                    <p className="font-semibold">{deed.title}</p>
                                    {deed.description && <p className="text-gray-400 text-sm mt-1">{deed.description}</p>}
                                </div>
                            ))}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}