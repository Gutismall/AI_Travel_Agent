export default function StatCard({
    icon = "bolt",
    value = "2,840",
    label = "Calories Burned",
    iconBgColor = "bg-green-50",
    iconTextColor = "text-green-600"
}) {
    return (
        <div className="bg-white rounded-xl border border-border-light shadow-sm p-6 flex items-center gap-5">
            <div className={`h-12 w-12 rounded-full ${iconBgColor} ${iconTextColor} flex items-center justify-center`}>
                <span className="material-symbols-outlined text-3xl">{icon}</span>
            </div>
            <div>
                <h4 className="text-2xl font-black text-slate-custom">{value}</h4>
                <p className="text-sm font-medium text-slate-secondary">{label}</p>
            </div>
        </div>
    );
}
