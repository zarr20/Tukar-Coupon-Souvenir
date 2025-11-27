import { useSouvenir } from "./useSouvenir";

interface Props {
  slug: string;
}

export default function SouvenirDetail({ slug }: Props) {
  const { data, loading, error } = useSouvenir(slug);

  return (
    <div className="w-full">
      <div className="w-full">
        {loading && (
          <div className="w-full text-center py-6 animate-pulse text-gray-400">
            Memuat data...
          </div>
        )}

        {error && (
          <div className="bg-red-900/40 border border-red-700 text-red-300 p-4 rounded-xl">
            Terjadi kesalahan: {error}
          </div>
        )}

        {!loading && !error && !data && (
          <div className="bg-yellow-900/40 border border-yellow-700 text-yellow-300 p-4 rounded-xl">
            Souvenir tidak ditemukan.
          </div>
        )}

        {data && (
          <div className="w-full bg-gray-800 shadow-lg rounded-2xl p-6 border border-gray-700">
            <div className="text-center mb-4">
              <h2 className="text-2xl font-semibold text-white">{data.nama}</h2>
              <p className="text-gray-400 text-sm">Slug: {data.slug}</p>
            </div>

            <div className="bg-gray-700 border border-gray-600 rounded-xl p-4 text-center">
              <p className="text-lg font-medium text-blue-300">🎁 Souvenir Anda:</p>
              <p className="text-2xl font-bold text-blue-400 mt-1">{data.souvenir}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
