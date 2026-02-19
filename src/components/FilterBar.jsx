export const FilterBar = ({ selectedType, onTypeChange, genres, selectedGenre, onGenreChange }) => {
  return (
    <div className="flex flex-wrap gap-4 items-center">
      <div className="flex gap-2">
        <button
          onClick={() => onTypeChange('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedType === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Todos
        </button>
        <button
          onClick={() => onTypeChange('movie')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedType === 'movie'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Películas
        </button>
        <button
          onClick={() => onTypeChange('tv')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedType === 'tv'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Series
        </button>
      </div>

      <select
        value={selectedGenre}
        onChange={(e) => onGenreChange(e.target.value)}
        className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Todos los géneros</option>
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
    </div>
  );
};