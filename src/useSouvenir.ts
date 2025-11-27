import { useEffect, useState } from "react";

export interface SouvenirItem {
    slug: string;
    nama: string;
    souvenir: string;
}

export function useSouvenir(slug: string) {
    const [data, setData] = useState<SouvenirItem | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!slug) return;

        const fetchSouvenir = async () => {
            try {
                setLoading(true);
                setError(null);

                const res = await fetch(
                  `${import.meta.env.VITE_SHEETDB_API_URL}/search?slug=${slug}`
                );

                if (!res.ok) throw new Error("Gagal memuat data");

                const json: SouvenirItem[] = await res.json();

                setData(json[0] ?? null);
            } catch (err: any) {
                setError(err.message);
                setData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchSouvenir();
    }, [slug]);

    return { data, loading, error };
}
