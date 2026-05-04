/** @type {import('tailwindcss').Config} */
module.exports = {
    // content: [
    //     "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    //     "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    //     "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    //     "./src/**/*.{js,ts,jsx,tsx,mdx}",
    // ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#2463eb",
                "background-light": "#f8fafc",
                "background-dark": "#111621",
                "slate-900": "#0f172a",
                "slate-dark": "#0f172a",
                "slate-custom": "#0f172a",
                "slate-secondary": "#64748b",
                "slate-500": "#64748b",
                "white": "#ffffff",
                "input-bg": "#f1f5f9",
                "text-muted": "#4d6599",
                "border-light": "#e2e8f0",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "2xl": "1rem",
                "full": "9999px"
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/container-queries'),
    ],
};
