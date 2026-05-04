'use client';

import { useState, useEffect, useCallback } from 'react';
import { getTrails } from '../utils/api/trails';

export function useTrailHistory() {
    const [trails, setTrails] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    // Incrementing fetchKey re-triggers the effect without changing the page —
    // used by the retry button to re-fetch after an error
    const [fetchKey, setFetchKey] = useState(0);

    useEffect(() => {
        let cancelled = false;

        const fetch = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await getTrails(page);
                if (!cancelled) {
                    setTrails(data.trails);
                    setTotalPages(data.totalPages);
                }
            } catch {
                if (!cancelled) setError('Failed to load your trails. Please try again.');
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        fetch();
        return () => { cancelled = true; };
    }, [page, fetchKey]);

    const retry = useCallback(() => setFetchKey(k => k + 1), []);

    const handlePageChange = useCallback((newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setPage(newPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [totalPages]);

    return { trails, loading, error, page, totalPages, retry, handlePageChange };
}
