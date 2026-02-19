import { motion } from 'framer-motion';
import { getImageUrl } from '../services/tmdbApi';

export const MovieCard = ({ item, onFavoriteToggle, isFavorite, index = 0 }) => {
  const title = item.title || item.name;
  const releaseDate = item.release_date || item.first_air_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';
  const mediaType = item.media_type || item.type;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
    >
      <div className="relative">
        <img
          src={getImageUrl(item.poster_path) || 'https://via.placeholder.com/500x750?text=Sin+Imagen'}
          alt={title}
          className="w-full h-96 object-cover"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle(item);
          }}
          className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
        >
          <span className="text-2xl">
            {isFavorite ? '❤️' : '🤍'}
          </span>
        </button>
        <div className="absolute top-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
          {mediaType === 'movie' ? '🎬 Película' : '📺 Serie'}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1 truncate dark:text-white">{title}</h3>
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
          <span>{year}</span>
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">⭐</span>
            <span>{item.vote_average ? item.vote_average.toFixed(1) : 'N/A'}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};