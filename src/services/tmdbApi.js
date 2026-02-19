const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Función para buscar películas/series
export const searchMulti = async (query, page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=es-ES&page=${page}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error buscando:', error);
    throw error;
  }
};

// Función para obtener detalles de una película/serie
export const getDetails = async (mediaType, id) => {
  try {
    const response = await fetch(
      `${BASE_URL}/${mediaType}/${id}?api_key=${API_KEY}&language=es-ES&append_to_response=credits`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error obteniendo detalles:', error);
    throw error;
  }
};

// Función para obtener géneros
export const getGenres = async () => {
  try {
    const [moviesRes, tvRes] = await Promise.all([
      fetch(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=es-ES`),
      fetch(`${BASE_URL}/genre/tv/list?api_key=${API_KEY}&language=es-ES`)
    ]);
    
    const moviesData = await moviesRes.json();
    const tvData = await tvRes.json();
    
    return [...moviesData.genres, ...tvData.genres];
  } catch (error) {
    console.error('Error obteniendo géneros:', error);
    throw error;
  }
};

// Helper para construir URLs de imágenes
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

// Función para obtener películas/series populares
export const getTrending = async (mediaType = 'all', timeWindow = 'week', page = 1) => {
  try {
    const response = await fetch(
      `${BASE_URL}/trending/${mediaType}/${timeWindow}?api_key=${API_KEY}&language=es-ES&page=${page}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error obteniendo trending:', error);
    throw error;
  }
};