import { useNavigate } from 'react-router-dom';
import { MovieGrid } from '../components/MovieGrid';
import { MovieCard } from '../components/MovieCard';
import { useFavorites } from '../hooks/useFavorites';

export const Favorites = () => {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();

  const handleCardClick = (item) => {
    const mediaType = item.media_type || item.type;
    navigate(`/detail/${mediaType}/${item.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-gray-900 dark:bg-black text-white py-6 shadow-xl border-b-4 border-blue-500">
  <div className="container mx-auto px-4">
    <div className="flex items-center justify-between">
      <h1 className="text-3xl md:text-4xl font-bold">
        <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          ❤️ Mis Favoritos
        </span>
      </h1>
      <button
        onClick={() => navigate('/')}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        ← Volver al inicio
      </button>
    </div>
  </div>
</header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
              No tienes favoritos guardados
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Explorar películas y series
            </button>
          </div>
        ) : (
          <>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              {favorites.length} favorito{favorites.length !== 1 ? 's' : ''}
            </p>
            <MovieGrid>
  {favorites.map((item, index) => (
    <div key={item.id} onClick={() => handleCardClick(item)}>
      <MovieCard
        item={item}
        isFavorite={isFavorite(item.id)}
        onFavoriteToggle={toggleFavorite}
        index={index}
      />
    </div>
  ))}
</MovieGrid>
          </>
        )}
      </main>
    </div>
  );
};