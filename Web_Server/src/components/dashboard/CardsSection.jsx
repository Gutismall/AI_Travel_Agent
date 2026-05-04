import RecentTrailCard from './RecentTrailCard';

export default function CardsSection() {
    return (
        <section className="mb-16" id="cards">
            <div className="border-b border-border-light pb-4 mb-8">
                <h3 className="text-2xl font-bold text-slate-custom">Trip suggestions</h3>
                <p className="text-slate-secondary mt-1">Here are some suggestions for your next trip:</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <RecentTrailCard title="Alpine Peak Loop" difficulty="I ntermediate" distance="12.4 km" elevation="450m" imageUrl='https://lh3.googleusercontent.com/aida-public/AB6AXuCupCfRuQ5BFcjqACoOHScFqoyhohftZSOdymlP9tWtXFcSGOSKoCicV0pQzd78CWjdxv9EfoxqNv0tCtw-sa1a2RdiMnWFoedj4ChzQrbeMtbwsdchuI9XkPrd6JQQwEsmISz3ZwjAXFC-mQX3ipiqKrrlDjAo1nCcwF5qAQij3kTf_O4HEynHtELTjBe9k4ESyLNI4iWDZHc6-Khl1kiVUeh0QLZM5sNb_LexE88tooRKTEXgiXXHSs_AbSH1sy1pa7NPV5fDMu42' />
                <RecentTrailCard title="Alpine Peak Loop" difficulty="Intermediate" distance="12.4 km" elevation="450m" imageUrl='https://lh3.googleusercontent.com/aida-public/AB6AXuCupCfRuQ5BFcjqACoOHScFqoyhohftZSOdymlP9tWtXFcSGOSKoCicV0pQzd78CWjdxv9EfoxqNv0tCtw-sa1a2RdiMnWFoedj4ChzQrbeMtbwsdchuI9XkPrd6JQQwEsmISz3ZwjAXFC-mQX3ipiqKrrlDjAo1nCcwF5qAQij3kTf_O4HEynHtELTjBe9k4ESyLNI4iWDZHc6-Khl1kiVUeh0QLZM5sNb_LexE88tooRKTEXgiXXHSs_AbSH1sy1pa7NPV5fDMu42' />
                <RecentTrailCard title="Alpine Peak Loop" difficulty="Intermediate" distance="12.4 km" elevation="450m" imageUrl='https://lh3.googleusercontent.com/aida-public/AB6AXuCupCfRuQ5BFcjqACoOHScFqoyhohftZSOdymlP9tWtXFcSGOSKoCicV0pQzd78CWjdxv9EfoxqNv0tCtw-sa1a2RdiMnWFoedj4ChzQrbeMtbwsdchuI9XkPrd6JQQwEsmISz3ZwjAXFC-mQX3ipiqKrrlDjAo1nCcwF5qAQij3kTf_O4HEynHtELTjBe9k4ESyLNI4iWDZHc6-Khl1kiVUeh0QLZM5sNb_LexE88tooRKTEXgiXXHSs_AbSH1sy1pa7NPV5fDMu42' />
            </div>
        </section>
    );
}
