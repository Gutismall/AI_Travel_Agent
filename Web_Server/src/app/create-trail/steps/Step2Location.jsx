'use client';

import { useMemo, memo } from 'react';
import { Country, City } from 'country-state-city';

function Step2Location({ trailData, updateTrailData, setCityValid }) {
    const countries = useMemo(() => Country.getAllCountries(), []);

    const cities = useMemo(
        () => trailData.countryCode ? City.getCitiesOfCountry(trailData.countryCode) : [],
        [trailData.countryCode]
    );

    const handleCountryChange = (e) => {
        const inputName = e.target.value;
        const country = countries.find(c => c.name === inputName);

        if (country) {
            updateTrailData({ country: country.name, countryCode: country.isoCode, city: '', lat: null, lon: null });
        } else {
            updateTrailData({ country: inputName, countryCode: '', city: '', lat: null, lon: null });
        }
        setCityValid(false);
    };

    return (
        <>
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-slate-custom dark:text-white mb-2">Where do you want to go?</h1>
                <p className="text-slate-500 dark:text-slate-400">Tell us your destination to help us find the perfect trails.</p>
            </div>

            <div className="space-y-6 max-w-2xl mx-auto">
                {/* Country Select (Searchable) */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                        <span className="material-symbols-outlined text-lg">public</span>
                        Country
                    </label>
                    <div className="relative">
                        <input
                            type="text"
                            list="countries-datalist"
                            placeholder="Type to search your country..."
                            className="w-full h-14 px-4 rounded-lg bg-[#f1f5f9] dark:bg-slate-800 border-none text-slate-custom dark:text-white focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-700 transition-all text-base outline-none"
                            value={trailData.country}
                            onChange={handleCountryChange}
                            autoComplete="off"
                        />
                        <datalist id="countries-datalist">
                            {countries.map((country) => (
                                <option key={country.isoCode} value={country.name} />
                            ))}
                        </datalist>
                    </div>
                </div>

                {/* City Select (Searchable) */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                        <span className="material-symbols-outlined text-lg">location_city</span>
                        City or Region
                    </label>
                    <div className="relative">
                        <input
                            type="text"
                            list="cities-datalist"
                            placeholder={trailData.countryCode ? "Type to search your city..." : "Select a country first"}
                            className={`w-full h-14 px-4 rounded-lg bg-[#f1f5f9] dark:bg-slate-800 border-none text-slate-custom dark:text-white focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-slate-700 transition-all text-base outline-none ${!trailData.countryCode ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                            value={trailData.city}
                            onChange={(e) => {
                                const value = e.target.value;
                                updateTrailData({ city: value, lat: null, lon: null });
                                setCityValid(cities.some(c => c.name === value));
                            }}
                            disabled={!trailData.countryCode}
                            autoComplete="off"
                        />
                        <datalist id="cities-datalist">
                            {cities.map((city, index) => (
                                <option key={`${city.name}-${index}`} value={city.name} />
                            ))}
                        </datalist>
                    </div>
                </div>
            </div>
        </>
    );
}

export default memo(Step2Location);
