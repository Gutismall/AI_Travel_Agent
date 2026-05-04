'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { registerUser, loginUser } from '../../utils/api/auth';
import { saveTokens } from '../../utils/TokenHelper';
import logger from '../../utils/logger';


export default function RegisterPage() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsLoading(true);
        setError('');

        try {
            // Register user
            await registerUser(username, email, password);

            // Auto-login after successful registration
            const { accessToken, refreshToken, user } = await loginUser(email, password);

            // Store tokens
            saveTokens(accessToken, refreshToken);

            logger.log('Registered and logged in as:', user.username);

            // Navigate to create-trail
            router.push('/dashboard');
        } catch (err) {
            setError(err.message || 'Registration failed. Please try again.');
            setIsLoading(false);
        }
    };

    return (
        <main className="relative bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center font-display antialiased p-4">
            {/* Back Button */}
            <Link href="/" className="absolute top-6 left-6 p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined text-2xl">arrow_back</span>
            </Link>

            {/* Registration Card */}
            <div className="w-full max-w-[440px] bg-white dark:bg-slate-900 shadow-xl rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                {/* Header Section */}
                <div className="px-8 pt-10 pb-6 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-3xl">terrain</span>
                        </div>
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Create Account</h1>
                    <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm font-medium">Join the Trail community today</p>
                </div>

                {error && (
                    <div className="mx-8 p-3 mb-4 bg-red-50/10 border border-red-500 rounded-lg text-red-500 text-sm">
                        {error}
                    </div>
                )}

                {/* Form Section */}
                <form className="px-8 pb-8 space-y-5" onSubmit={handleSubmit}>
                    {/* Full Name / Username Field */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="username">
                            Username
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                <span className="material-symbols-outlined text-[20px]">person</span>
                            </div>
                            <input
                                className="block w-full pl-11 pr-4 py-3.5 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-primary transition-all duration-200 text-sm"
                                id="username"
                                name="username"
                                placeholder="Enter your username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Email Field (Optional for consistency) */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="email">
                            Email Address
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                <span className="material-symbols-outlined text-[20px]">mail</span>
                            </div>
                            <input
                                className="block w-full pl-11 pr-4 py-3.5 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-primary transition-all duration-200 text-sm"
                                id="email"
                                name="email"
                                placeholder="name@example.com"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200" htmlFor="password">
                            Password
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                <span className="material-symbols-outlined text-[20px]">lock</span>
                            </div>
                            <input
                                className="block w-full pl-11 pr-12 py-3.5 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-primary transition-all duration-200 text-sm"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                            <button className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-primary transition-colors" type="button">
                                <span className="material-symbols-outlined text-[20px]">visibility</span>
                            </button>
                        </div>
                    </div>

                    {/* Register Button */}
                    <div className="pt-2">
                        <button
                            className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 transform transition active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Creating account...' : 'Register'}
                        </button>
                    </div>
                </form>

                {/* Divider */}
                <div className="px-8 flex items-center gap-4 text-slate-300 dark:text-slate-700">
                    <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Or continue with</span>
                    <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1"></div>
                </div>

                {/* Social Register (Optional UI Polish) */}
                <div className="px-8 py-6 flex flex-col gap-4">
                    <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm font-medium text-slate-600 dark:text-slate-300">
                        <img alt="Google Logo" className="size-4" src="/google.png" />
                        Google
                    </button>
                </div>
                {/* Footer */}
                <div className="px-8 py-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 text-center">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Already have an account?
                        <Link href="/auth/login" className="text-primary font-bold hover:underline ml-1">
                            Log In
                        </Link>
                    </p>
                </div>
            </div>

            {/* Decorative Elements (Background Blobs) */}
            <div className="fixed top-0 left-0 -z-10 opacity-20 pointer-events-none">
                <div className="absolute -top-24 -left-24 size-96 bg-primary rounded-full blur-[100px]"></div>
            </div>
            <div className="fixed bottom-0 right-0 -z-10 opacity-20 pointer-events-none">
                <div className="absolute -bottom-24 -right-24 size-96 bg-blue-400 rounded-full blur-[100px]"></div>
            </div>
        </main>
    );
}
