import { landingPageData } from '../data/mockData';

export default function FeatureSection() {
    const { features, exploration } = landingPageData;

    return (
        <>
            {/* Features Grid */}
            <section id="features" className="py-24 md:py-32 bg-white">
                <div className="container mx-auto px-6 md:px-20">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">{features.title}</h2>
                        <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">{features.heading}</h3>
                        <p className="text-slate-500 text-lg">{features.description}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.cards.map((card, index) => (
                            <div key={index} className="group p-8 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300">
                                <div className="size-14 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                                    <span className="material-symbols-outlined text-primary group-hover:text-white text-3xl">{card.icon}</span>
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h4>
                                <p className="text-slate-500 leading-relaxed">
                                    {card.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Secondary Feature / Image Section */}
            <section className="py-24 bg-background-light">
                <div className="container mx-auto px-6 md:px-20">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="w-full lg:w-1/2">
                            <img
                                alt={exploration.imageAlt}
                                className="rounded-3xl shadow-2xl"
                                data-alt={exploration.imageAlt}
                                src={exploration.image}
                            />
                        </div>
                        <div className="w-full lg:w-1/2 space-y-6">
                            <h2 className="text-3xl md:text-4xl font-black text-slate-900">{exploration.heading}</h2>
                            <p className="text-slate-500 text-lg leading-relaxed">
                                {exploration.description}
                            </p>
                            <ul className="space-y-4">
                                {exploration.benefits.map((benefit, index) => (
                                    <li key={index} className="flex items-center gap-3 text-slate-900 font-medium">
                                        <span className="material-symbols-outlined text-primary">check_circle</span>
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
