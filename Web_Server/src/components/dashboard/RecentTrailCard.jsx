export default function RecentTrailCard({
    title = "Alpine Peak Loop",
    difficulty = "Intermediate",
    distance = "12.4 km",
    elevation = "450m",
    imageUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCupCfRuQ5BFcjqACoOHScFqoyhohftZSOdymlP9tWtXFcSGOSKoCicV0pQzd78CWjdxv9EfoxqNv0tCtw-sa1a2RdiMnWFoedj4ChzQrbeMtbwsdchuI9XkPrd6JQQwEsmISz3ZwjAXFC-mQX3ipiqKrrlDjAo1nCcwF5qAQij3kTf_O4HEynHtELTjBe9k4ESyLNI4iWDZHc6-Khl1kiVUeh0QLZM5sNb_LexE88tooRKTEXgiXXHSs_AbSH1sy1pa7NPV5fDMu42',
    imageAlt = 'Scenic mountain trail view'
}) {
    return (
        <div className="bg-white rounded-xl border border-border-light shadow-sm overflow-hidden flex flex-col group cursor-pointer hover:shadow-md transition-shadow">
            <div className="h-48 bg-slate-200 relative">
                <div className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-105" data-alt={imageAlt} style={{ backgroundImage: `url("${imageUrl}")` }}></div>
                <div className="absolute top-3 right-3">
                    <span className="bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-custom uppercase shadow-sm">{difficulty}</span>
                </div>
            </div>
            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-slate-custom text-lg">{title}</h4>
                    <span className="material-symbols-outlined text-slate-secondary text-xl">favorite</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-secondary mb-4">
                    <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">distance</span>
                        {distance}
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">elevation</span>
                        {elevation}
                    </div>
                </div>
                <button className="w-full bg-slate-50 border border-slate-200 text-slate-custom font-bold py-2 rounded-lg text-sm hover:bg-slate-100 transition-colors">
                    View Details
                </button>
            </div>
        </div>
    );
}
