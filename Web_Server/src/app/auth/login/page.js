'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loginUser } from '../../utils/api/auth';
import { saveTokens } from '../../utils/TokenHelper';
import logger from '../../utils/logger';


export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            // Call real Auth_server API
            const { accessToken, refreshToken, user } = await loginUser(email, password);

            saveTokens(accessToken, refreshToken);

            logger.log('Logged in as:', user.email);

            // Navigate to create-trail after login
            router.push('/dashboard');
        } catch (err) {
            setError(err.message || 'Login failed. Please try again.');
            setIsLoading(false);
        }
    };

    return (
        <main className="relative bg-background-light dark:bg-background-dark min-h-screen flex items-center justify-center p-4 font-display">
            {/* Back Button */}
            <Link href="/" className="absolute top-6 left-6 p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined text-2xl">arrow_back</span>
            </Link>

            <div className="w-full max-w-[440px] flex flex-col items-center">
                {/* Branding Header */}
                <div className="flex items-center gap-3 mb-8">
                    <div className="bg-primary p-2 rounded-lg shadow-sm">
                        <span className="material-symbols-outlined text-white text-3xl">terrain</span>
                    </div>
                    <h2 className="text-slate-dark dark:text-white text-2xl font-bold tracking-tight">Trail App</h2>
                </div>

                {/* Login Card */}
                <div className="bg-white dark:bg-slate-900 w-full p-8 rounded-lg shadow-md border border-slate-200 dark:border-slate-800">
                    <div className="text-center mb-8">
                        <h1 className="text-slate-dark dark:text-white text-2xl font-bold mb-2">Welcome Back</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">Enter your credentials to access your account</p>
                    </div>

                    {error && (
                        <div className="p-3 mb-4 bg-red-50/10 border border-red-500 rounded-lg text-red-500 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Username Field */}
                        <div>
                            <label className="block text-slate-700 dark:text-slate-300 text-sm font-semibold mb-2" htmlFor="Email">Email</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">person</span>
                                <input
                                    className="w-full bg-input-bg dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:border-primary transition-all placeholder:text-slate-400"
                                    id="Email"
                                    placeholder="Enter your Email"
                                    type="text"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="text-slate-700 dark:text-slate-300 text-sm font-semibold" htmlFor="password">Password</label>
                                <a className="text-primary hover:underline text-xs font-medium" href="#">Forgot password?</a>
                            </div>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">lock</span>
                                <input
                                    className="w-full bg-input-bg dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg py-3 pl-10 pr-12 focus:ring-2 focus:ring-primary focus:border-primary transition-all placeholder:text-slate-400"
                                    id="password"
                                    placeholder="••••••••"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" type="button">
                                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                                </button>
                            </div>
                        </div>

                        {/* Log In Button */}
                        <button
                            className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-sm transform transition-all active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            type="submit"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Logging in...' : 'Log In'}
                        </button>
                    </form>

                    {/* Social Login Divider */}
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white dark:bg-slate-900 text-slate-500">Or continue with</span>
                        </div>
                    </div>

                    {/* Social Buttons */}
                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-2 py-2 px-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                            <img alt="" className="w-5 h-5" src="/google.png" />
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Google</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 py-2 px-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                            <span className="material-symbols-outlined text-slate-900 dark:text-white">account_circle</span>
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">SSO</span>
                        </button>
                    </div>
                </div>

                {/* Register Footer */}
                <p className="mt-8 text-slate-600 dark:text-slate-400 text-sm">
                    Don't have an account?
                    <Link href="/auth/register" className="text-primary font-bold hover:underline ml-1">
                        Register
                    </Link>
                </p>

                {/* Help Link */}
                <div className="mt-12">
                    <button className="flex items-center gap-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 text-xs transition-colors">
                        <span className="material-symbols-outlined text-[16px]">help</span>
                        <span>Need help with your account?</span>
                    </button>
                </div>
            </div>
        </main>
    );
}
