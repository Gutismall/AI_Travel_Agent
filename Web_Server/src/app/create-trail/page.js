'use client';

import { useReducer, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import Navbar from '../../components/Navbar';
import UserActionButton from '../../components/dashboard/UserActionButton';
import Step1Type from './steps/Step1Type';
import Step2Location from './steps/Step2Location';
import Step3Duration from './steps/Step3Duration';
import Step4Review from './steps/Step4Review';
import StepsNavigation from './StepsNavigation';
import Footer from '../../components/Footer';
import { generateTrail, saveTrail } from '../utils/api/trails';
import { trailReducer, initialState } from './trailReducer';
import PageLoader from '../../components/common/PageLoader';
import logger from '../utils/logger';

// These arrays never change, so they live outside the component.
// Inside the component they would be recreated as new array references on every render.
const navItems = [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Trails', href: '/create-trail' },
    { label: 'History', href: '/trail-history' },
];

const steps = [
    { number: 1, label: 'Type' },
    { number: 2, label: 'Details' },
    { number: 3, label: 'Preferences' },
    { number: 4, label: 'Review' },
];

export default function CreateTrailPage() {
    const router = useRouter();

    const [state, dispatch] = useReducer(trailReducer, initialState);
    const { currentStep, isTransitioning, isLoading, generatedTrail, trailData, error, cityValid } = state;

    const setCityValid = useCallback((isValid) => {
        dispatch({ type: 'SET_CITY_VALID', payload: isValid });
    }, []);

    const updateTrailData = useCallback((fieldOrObject, value) => {
        const update = typeof fieldOrObject === 'object'
            ? fieldOrObject
            : { [fieldOrObject]: value };
        dispatch({ type: 'UPDATE_TRAIL_DATA', payload: update });
    }, []);

    const handleNext = useCallback(async () => {
        if (currentStep === 3) {
            dispatch({ type: 'SET_LOADING', payload: true });
            try {
                const trail = await generateTrail({
                    trailType: trailData.trailType,
                    country: trailData.country,
                    city: trailData.city,
                    duration: trailData.duration,
                });
                logger.info('Trail generated successfully', { trail });
                // SET_LOADING false + advance step + store trail — all in one dispatch
                dispatch({ type: 'SET_LOADING', payload: false });
                dispatch({ type: 'NEXT_STEP', payload: trail });
                return;
            } catch (err) {
                logger.error('Failed to generate trail', err?.message ?? err);
                dispatch({ type: 'SET_ERROR', payload: 'Failed to generate trail. Please go back and try again.' });
            }
        }

        if (currentStep < 4) {
            dispatch({ type: 'SET_TRANSITIONING', payload: true });
            setTimeout(() => {
                dispatch({ type: 'NEXT_STEP', payload: null });
            }, 300);
        }
    }, [currentStep, trailData]);

    const handleBack = useCallback(() => {
        if (currentStep > 1) {
            dispatch({ type: 'SET_TRANSITIONING', payload: true });
            setTimeout(() => {
                dispatch({ type: 'PREV_STEP' });
            }, 300);
        }
    }, [currentStep]);

    const handleSubmit = useCallback(async () => {
        if (!generatedTrail) return;
        dispatch({ type: 'SET_LOADING', payload: true });
        try {
            const name = `${trailData.city} ${trailData.trailType === 'bike' ? 'Cycling' : 'Hiking'} Trail`;

            await saveTrail({
                name,
                duration: trailData.duration,
                trailType: trailData.trailType,
                trailData: generatedTrail,
            });

            router.push('/trail-history');
        } catch {
            dispatch({ type: 'SET_ERROR', payload: 'Failed to save trail. Please try again.' });
        } finally {
            dispatch({ type: 'SET_LOADING', payload: false });
        }
    }, [generatedTrail, trailData, router]);

    const { user, loading: authLoading } = useAuth();

    if (authLoading) return <PageLoader />;

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen font-display flex flex-col">
            <Navbar navItems={navItems} rightContent={<UserActionButton user={user} />} />

            {/* Main Content Container */}
            <main className="max-w-4xl mx-auto px-4 py-12 flex-grow w-full">

                {/* Progress Stepper */}
                <StepsNavigation steps={steps} currentStep={currentStep} />

                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden">

                    {/* Step Content Wrapper with Transition */}
                    <div
                        className={`transition-all duration-300 ease-in-out transform ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
                            }`}
                    >
                        <div className="p-8 md:p-12">
                            {/* Step 1: Trail Type */}
                            {currentStep === 1 && (
                                <Step1Type trailData={trailData} updateTrailData={updateTrailData} />
                            )}

                            {/* Step 2: Location */}
                            {currentStep === 2 && (
                                <Step2Location trailData={trailData} updateTrailData={updateTrailData} setCityValid={setCityValid} />
                            )}

                            {/* Step 3: Duration */}
                            {currentStep === 3 && (
                                <Step3Duration trailData={trailData} updateTrailData={updateTrailData} />
                            )}

                            {/* Step 4: Review */}
                            {currentStep === 4 && (
                                <Step4Review trailData={trailData} generatedTrail={generatedTrail} />
                            )}
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="px-8 py-3 bg-red-50 dark:bg-red-900/20 border-t border-red-100 dark:border-red-800 flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                            <span className="material-symbols-outlined text-base">error</span>
                            {error}
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="px-8 py-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <button
                            onClick={handleBack}
                            disabled={currentStep === 1 || isTransitioning || isLoading}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors ${currentStep === 1 || isTransitioning || isLoading ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                        >
                            <span className="material-symbols-outlined text-lg">arrow_back</span>
                            Back
                        </button>

                        {currentStep < 4 ? (
                            <button
                                onClick={handleNext}
                                disabled={
                                    isTransitioning || isLoading ||
                                    (currentStep === 1 && !trailData.trailType) ||
                                    (currentStep === 2 && (!trailData.country || !cityValid)) ||
                                    (currentStep === 3 && !trailData.duration)
                                }
                                className={`flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-blue-700 shadow-md shadow-primary/20 transition-all active:scale-95 ${(isTransitioning || isLoading ||
                                    (currentStep === 1 && !trailData.trailType) ||
                                    (currentStep === 2 && (!trailData.country || !cityValid)) ||
                                    (currentStep === 3 && !trailData.duration))
                                    ? 'opacity-50 cursor-not-allowed'
                                    : ''
                                    }`}
                            >
                                {isLoading && currentStep === 3 ? (
                                    <>
                                        Generating...
                                        <span className="material-symbols-outlined text-lg animate-spin">refresh</span>
                                    </>
                                ) : (
                                    <>
                                        Next
                                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                    </>
                                )}
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                disabled={isTransitioning || isLoading || !generatedTrail}
                                className={`flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-blue-700 shadow-md shadow-primary/20 transition-all active:scale-95 ${isTransitioning || isLoading || !generatedTrail ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {isLoading ? (
                                    <>
                                        Saving...
                                        <span className="material-symbols-outlined text-lg animate-spin">refresh</span>
                                    </>
                                ) : (
                                    <>
                                        Create Trail
                                        <span className="material-symbols-outlined text-lg">check</span>
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </div>

                {/* Footer Help */}
                <div className="mt-8 text-center">
                    <p className="text-sm text-slate-400">
                        Step {currentStep} of 4 • <a href="#" className="text-primary hover:underline font-medium">Need help choosing?</a>
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
}
