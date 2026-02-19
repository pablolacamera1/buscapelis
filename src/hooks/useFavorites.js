import { useState, useEffect } from 'react';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState(() => {
    // Cargar favoritos del localStorage al inicializar
    const savedFavorites = localStorage.getItem('movieFavorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // Guardar favoritos en localStorage cada vez que cambien
  useEffect(() => {
    console.log('💾 Guardando en localStorage:', favorites);
    localStorage.setItem('movieFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Agregar a favoritos
  const addFavorite = (item) => {
    console.log('🔴 Agregando:', item);
    setFavorites(prev => {
      if (prev.some(fav => fav.id === item.id)) {
        console.log('⚠️ Ya existe');
        return prev;
      }
      const newFavorites = [...prev, item];
      console.log('✅ Nuevos favoritos:', newFavorites);
      return newFavorites;
    });
  };

  // Quitar de favoritos
  const removeFavorite = (id) => {
    console.log('🗑️ Removiendo:', id);
    setFavorites(prev => prev.filter(item => item.id !== id));
  };

  // Verificar si está en favoritos
  const isFavorite = (id) => {
    return favorites.some(item => item.id === id);
  };

  // Alternar favorito
  const toggleFavorite = (item) => {
    console.log('🔄 Toggle favorito:', item);
    if (isFavorite(item.id)) {
      removeFavorite(item.id);
    } else {
      addFavorite(item);
    }
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    toggleFavorite
  };
};