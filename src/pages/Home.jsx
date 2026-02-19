import { useState, useEffect } from 'react';
import { SearchBar } from '../components/SearchBar';
import { FilterBar } from '../components/FilterBar';
import { MovieGrid } from '../components/MovieGrid';
import { MovieCard } from '../components/MovieCard';
import { Pagination } from '../components/Pagination';
import { searchMulti, getGenres, getTrending } from '../services/tmdbApi';
import { useFavorites } from '../hooks/useFavorites';
import { useNavigate } from 'react-router-dom';

export const Home = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedType, setSelectedType] = useState('all');
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [showingTrending, setShowingTrending] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [currentQuery, setCurrentQuery] = useState('');
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  // Cargar géneros al montar el componente
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const genresData = await getGenres();
        setGenres(genresData);
      } catch (err) {
        console.error('Error cargando géneros:', err);
      }
    };
    fetchGenres();
  }, []);

  // Cargar contenido trending al inicio
  useEffect(() => {
    const fetchTrending = async () => {
      setLoading(true);
      try {
        const data = await getTrending('all', 'week', currentPage);
        setResults(data.results);
        setTotalPages(Math.min(data.total_pages, 500)); // TMDB limita a 500 páginas
      } catch (err) {
        console.error('Error cargando trending:', err);
      } finally {
        setLoading(false);
      }
    };
    
    if (showingTrending) {
      fetchTrending();
    }
  }, [currentPage, showingTrending]);

  const handleSearch = async (query, page = 1) => {
    setLoading(true);
    setError(null);
    setShowingTrending(false);
    setCurrentQuery(query);
    setCurrentPage(page);
    
    try {
      const data = await searchMulti(query, page);
      setResults(data.results);
      setTotalPages(Math.min(data.total_pages, 500));
    } catch (err) {
      setError('Error al buscar. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (showingTrending) {
      // Se recargará automáticamente por el useEffect
    } else {
      handleSearch(currentQuery, newPage);
    }
  };

  // Filtrar resultados
  const filteredResults = results.filter((item) => {
    const typeMatch = selectedType === 'all' || item.media_type === selectedType;
    const genreMatch = !selectedGenre || (item.genre_ids && item.genre_ids.includes(parseInt(selectedGenre)));
    return typeMatch && genreMatch;
  });

  const handleCardClick = (item) => {
    const mediaType = item.media_type || item.type;
    navigate(`/detail/${mediaType}/${item.id}`);
  };

  return (
<div className="min-h-screen bg-gray-50 dark:bg-gray-900">      {/* Header */}
<header className="bg-gray-900 dark:bg-black text-white py-8 shadow-xl border-b-4 border-blue-500">
  <div className="container mx-auto px-4">
    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
      <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
        Buscapelis
      </span>
    </h1>
    <SearchBar onSearch={handleSearch} />
  </div>
</header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        {results.length > 0 && (
          <div className="mb-6">
            <FilterBar
              selectedType={selectedType}
              onTypeChange={setSelectedType}
              genres={genres}
              selectedGenre={selectedGenre}
              onGenreChange={setSelectedGenre}
            />
          </div>
        )}

        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
<p className="mt-4 text-gray-600 dark:text-gray-300">Cargando...</p>          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {!loading && filteredResults.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-4">
<p className="text-gray-600 dark:text-gray-300">                {showingTrending 
                  ? `🔥 Trending esta semana - Página ${currentPage} de ${totalPages}` 
                  : `${filteredResults.length} resultado${filteredResults.length !== 1 ? 's' : ''} - Página ${currentPage} de ${totalPages}`
                }
              </p>
            </div>
            <MovieGrid>
  {filteredResults.map((item, index) => (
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

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>
    </div>
  );
};