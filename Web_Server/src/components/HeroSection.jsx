import { landingPageData } from '../data/mockData';

export default function HeroSection() {
    const { hero } = landingPageData;

    return (
        <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with subtle wash for text readability */}
            <div className="absolute inset-0 z-0">
                <img
                    alt={hero.backgroundAlt}
                    className="w-full h-full object-cover"
                    data-alt={hero.backgroundAlt}
                    src={hero.backgroundImage}
                />
                <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div>
            </div>

            {/* Hero Content */}
            <div className="relative z-10 container mx-auto px-6 text-center">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight mb-6">
                    Track Your <br className="hidden md:block" /> <span className="text-primary">Adventures</span>
                </h1>
                <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-slate-900">
                    {hero.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="w-full sm:w-auto min-w-[180px] bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl shadow-primary/25">
                        {hero.cta}
                    </button>
                    <button className="w-full sm:w-auto min-w-[180px] bg-white/80 hover:bg-white text-slate-900 px-8 py-4 rounded-xl text-lg font-bold transition-all border border-slate-200">
                        {hero.moreInfo}
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
                <span className="material-symbols-outlined text-slate-900">keyboard_double_arrow_down</span>
            </div>
        </header>
    );
}
