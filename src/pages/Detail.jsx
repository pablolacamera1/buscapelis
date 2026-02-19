import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDetails, getImageUrl } from '../services/tmdbApi';
import { useFavorites } from '../hooks/useFavorites';

export const Detail = () => {
  const { mediaType, id } = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const data = await getDetails(mediaType, id);
        setDetails(data);
      } catch (err) {
        console.error('Error cargando detalles:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [mediaType, id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">No se encontraron detalles</p>
      </div>
    );
  }

  const title = details.title || details.name;
  const releaseDate = details.release_date || details.first_air_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';

  return (
<div className="min-h-screen bg-gray-50 dark:bg-gray-900">      {/* Header con botón volver */}
<header className="bg-gray-900 dark:bg-black text-white py-4 shadow-xl border-b-4 border-blue-500">
  <div className="container mx-auto px-4">
    <button
      onClick={() => navigate('/')}
      className="flex items-center gap-2 hover:text-blue-400 transition-colors"
    >
      ← Volver al inicio
    </button>
  </div>
</header>

      <main className="container mx-auto px-4 py-8">
<div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">          <div className="md:flex">
            {/* Poster */}
            <div className="md:w-1/3">
              <img
                src={getImageUrl(details.poster_path, 'w500') || 'https://via.placeholder.com/500x750?text=Sin+Imagen'}
                alt={title}
                className="w-full h-auto"
              />
            </div>

            {/* Información */}
            <div className="md:w-2/3 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
<h1 className="text-3xl font-bold mb-2 dark:text-white">{title}</h1>                  <p className="text-gray-600 dark:text-gray-300">{year}</p>
                </div>
                <button
                  onClick={() => toggleFavorite({ ...details, media_type: mediaType })}
                  className="bg-white border-2 border-gray-300 rounded-full p-3 hover:bg-gray-100 transition-colors"
                >
                  <span className="text-3xl">
                    {isFavorite(details.id) ? '❤️' : '🤍'}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500 text-xl">⭐</span>
                  <span className="font-bold">{details.vote_average?.toFixed(1)}</span>
                  <span className="text-gray-500">/ 10</span>
                </div>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">
                  {mediaType === 'movie' ? '🎬 Película' : '📺 Serie'}
                </span>
              </div>

              {details.genres && details.genres.length > 0 && (
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {details.genres.map((genre) => (
                      <span
                        key={genre.id}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-6">
<h2 className="text-xl font-bold mb-2 dark:text-white">Sinopsis</h2>                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {details.overview || 'No hay sinopsis disponible.'}
                </p>
              </div>

              {details.credits?.cast && details.credits.cast.length > 0 && (
                <div>
<h2 className="text-xl font-bold mb-3 dark:text-white">Reparto principal</h2>                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {details.credits.cast.slice(0, 6).map((actor) => (
                      <div key={actor.id} className="flex items-center gap-3">
                        {actor.profile_path && (
                          <img
                            src={getImageUrl(actor.profile_path, 'w185')}
                            alt={actor.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        )}
                        <div>
<p className="font-medium text-sm dark:text-white">{actor.name}</p>                          <p className="text-xs text-gray-500">{actor.character}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};