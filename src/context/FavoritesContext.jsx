import { Children } from 'react';
import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export const FavoritesProvider = ({children}) => {
    const [favorites, setFavorites] = useState([]);

    //cargar favoritos desde el localstorage al iniciar
    useEffect(() =>{
        const savedFavorites = localStorage.getItem('narutoFavorites');
        if (savedFavorites) {
            setFavorites(JSON.parse(savedFavorites));
        }
    }, []);
    
    // guarda en localstorage cada vez que cambian los favoritos
    useEffect(() =>{
        localStorage.setItem('narutoFavorites', JSON.stringify(favorites));
    },[favorites]);

    // anadir favoritos
    const addFavorites = (item) => {
        // Evitar duplicados
        if (!favorites.some(fav => fav.id === iteam.id && fav.type === item.type)) {
            const newFavorite = {
                ...item,
                type: item.type || 'character',
                addedAt: new Date().toISOString()
            };
            setFavorites(prev =>[...prev, newFavorite]);
        }
    };
    //Eliminar favoritos
    const removeFromFavorites = (id, type) => {
    setFavorites(prev =>
        prev.filter(fav => !(fav.id === id && fav.type === type))
    );
    };
    // verificar si esta en favoritos
    const isFavorite =(id, type) => {
        return favorites.some(fav => fav.id === id && fav.type === type)
    };
    return (
    <FavoritesContext.Provider value={{
      favorites,
      addToFavorites,
      removeFromFavorites,
      isFavorite
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};

// hook para usar el context
export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites se debe usar dentro de un FavoritesProvider');
  }
  return context;
};