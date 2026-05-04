'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { logoutUser } from '../../app/utils/api/auth';
import { getTokens, clearTokens } from '../../app/utils/TokenHelper';

export default function UserActionButton({ user }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (isModalOpen) {
            // Slight delay to ensure render happens before transition starts
            requestAnimationFrame(() => {
                setIsVisible(true);
            });
        } else {
            setIsVisible(false);
        }
    }, [isModalOpen]);

    // useCallback: handleClose is passed to multiple buttons inside the modal JSX.
    // Without it, every render produces a new function reference, causing those
    // buttons to re-evaluate. Empty deps [] — only calls state setters, reads nothing.
    const handleClose = useCallback(() => {
        setIsVisible(false);
        setTimeout(() => {
            setIsModalOpen(false);
        }, 300); // Match duration-300
    }, []);

    // handleSignOut depends on handleClose and router, so both are listed.
    const handleSignOut = useCallback(async () => {
        try {
            const { refreshToken } = getTokens();
            if (refreshToken) {
                // Call API to invalidate the refresh token on the backend
                await logoutUser(refreshToken);
            }
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            // Always clear tokens, even if the API call fails
            clearTokens();

            // Close modal and redirect
            handleClose();
            router.push('/auth/login');
        }
    }, [handleClose, router]);

    return (
        <>
            <div className="flex items-center gap-4">
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden border border-border-light cursor-pointer hover:opacity-80 transition-opacity"
                    title="User Settings"
                    data-alt="User profile avatar placeholder"
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCYkujPaYja9GpRcYSH_0ZjVo_u23riRMVA7SS_HLPswEUjCOod1OfTAojAfeiIgrnTA0WDCXT_5q9YdGcwmUZRENB9Udw7U6C7lrLaXLpvADizbyGjkezIRIXXZ11wZFlPnyY4ESV2Ewf1ypb7Vhw3Gqt4YUrBEsSyS8ByWwt6vMEscyobSuVfXZ2kR_GrpS8zhhS430KeJ3FdRKHp420awnqQpcII0zhgBkLsOcts-EXxaPyJebYAXu7fQCdoNU3Pnlhlu2NXFnVC")' }}
                >
                </button>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div
                    className={`fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                >
                    <div
                        className={`bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transition-all duration-300 ease-in-out transform ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                    >
                        {/* Modal Header */}
                        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">User Settings</h3>
                            <button
                                onClick={handleClose}
                                className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
                            >
                                <span className="material-symbols-outlined text-xl">close</span>
                            </button>
                        </div>

                        {/* Modal Content */}
                        <div className="p-6">
                            <div className="flex flex-col gap-6">
                                {/* User Info Section */}
                                <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                                    <div
                                        className="h-16 w-16 rounded-full bg-slate-200 overflow-hidden border border-border-light bg-cover bg-center shrink-0"
                                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCYkujPaYja9GpRcYSH_0ZjVo_u23riRMVA7SS_HLPswEUjCOod1OfTAojAfeiIgrnTA0WDCXT_5q9YdGcwmUZRENB9Udw7U6C7lrLaXLpvADizbyGjkezIRIXXZ11wZFlPnyY4ESV2Ewf1ypb7Vhw3Gqt4YUrBEsSyS8ByWwt6vMEscyobSuVfXZ2kR_GrpS8zhhS430KeJ3FdRKHp420awnqQpcII0zhgBkLsOcts-EXxaPyJebYAXu7fQCdoNU3Pnlhlu2NXFnVC")' }}
                                    ></div>
                                    <div className="flex flex-col overflow-hidden">
                                        {user ? (
                                            <>
                                                <h4 className="text-lg font-bold text-slate-900 dark:text-white truncate">{user.username || 'User'}</h4>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{user.email || 'user@example.com'}</p>
                                            </>
                                        ) : (
                                            <div className="animate-pulse flex flex-col gap-2">
                                                <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-24"></div>
                                                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-32"></div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Settings Options */}
                                <div className="space-y-3">
                                    <button className="w-full flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                                        <div className="flex items-center gap-3">
                                            <span className="material-symbols-outlined text-slate-500 group-hover:text-primary transition-colors">lock_reset</span>
                                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Reset Password</span>
                                        </div>
                                        <span className="material-symbols-outlined text-slate-400 text-sm">chevron_right</span>
                                    </button>

                                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <span className="material-symbols-outlined text-slate-500">dark_mode</span>
                                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Dark Mode</span>
                                        </div>
                                        <span className="material-symbols-outlined text-slate-400">toggle_off</span>
                                    </div>

                                    <div className="pt-2">
                                        <button
                                            onClick={handleSignOut}
                                            className="w-full py-2.5 flex items-center justify-center gap-2 text-sm text-red-500 font-medium hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-lg">logout</span>
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                            <button
                                onClick={handleClose}
                                className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
