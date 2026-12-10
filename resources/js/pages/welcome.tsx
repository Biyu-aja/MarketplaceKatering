import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Register from './auth/register';
import Login from './auth/login';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;
    const [tab, setTab] = useState('Register')
    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen items-center justify-center bg-black p-4">
                <div className="w-full max-w-md overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 shadow-lg">
                    <div className="grid grid-cols-2 border-b border-neutral-800">
                        <button
                            onClick={() => setTab('Register')}
                            className={`py-2.5 text-sm font-medium transition ${
                                tab === 'Register' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                            }`}
                        >
                            Register
                        </button>
                        <button
                            onClick={() => setTab('Login')}
                            className={`py-2.5 text-sm font-medium transition ${
                                tab === 'Login' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                            }`}
                        >
                            Login
                        </button>
                    </div>
                    <div className="[&>div]:min-h-0 [&>div]:p-6">
                        {tab === 'Register' ? <Register /> : <Login />}
                    </div>
                </div>
            </div>
        </>
    );
}
