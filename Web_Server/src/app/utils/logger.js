const isDev = process.env.NODE_ENV === 'development';

const logger = {
    log: (...args) => { if (isDev) console.log(...args); },
    info: (...args) => { if (isDev) console.info(...args); },
    error: (...args) => { if (isDev) console.error(...args); },
    warn: (...args) => { if (isDev) console.warn(...args); },
};

export default logger;
