'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const router = useRouter();
  const handleSubmit = (e:any) => {
    e.preventDefault();
    if (email && pass) {
      localStorage.setItem('ft_user', JSON.stringify({ email }));
      router.push('/transactions');
    } else {
      alert('Enter email and password (mock)');
    }
  };
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900'>
      <form onSubmit={handleSubmit} className='bg-white dark:bg-gray-800 p-8 rounded shadow w-full max-w-md'>
        <h2 className='text-2xl font-semibold mb-4 text-gray-800 dark:text-white'>Sign in</h2>
        <label className='block mb-2 text-sm text-gray-600 dark:text-gray-300'>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} className='w-full p-2 mb-4 border rounded' />
        <label className='block mb-2 text-sm text-gray-600 dark:text-gray-300'>Password</label>
        <input type='password' value={pass} onChange={e=>setPass(e.target.value)} className='w-full p-2 mb-6 border rounded' />
        <button className='w-full bg-blue-600 text-white py-2 rounded'>Sign in</button>
      </form>
    </div>
  );
}
