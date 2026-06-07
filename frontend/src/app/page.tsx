'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '../store/hooks';

export default function Home() {
  const router = useRouter();
  const { token } = useAppSelector(state => state.auth);

  useEffect(() => {
    if (token) {
      router.push('/dashboard');
    } else {
      router.push('/auth');
    }
  }, [token]);

  return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <p className="text-white">Загрузка...</p>
      </div>
  );
}