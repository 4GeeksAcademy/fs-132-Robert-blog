import { useFavorites } from '../context/FavoritesContext';
import { Heart, HeartFill } from 'react-bootstrap-icons';

const FavoriteButton = ({item}) => {
    const {addToFavorites, removeFromFavorites, isFavorites} = useFavorites();

    const handleClick =(e => {
        e.stopPropagation(); //es para evitar que se active el click en la tarjeta
        if (isFavorites(item.id, item.type)) {
            removeFromFavorites(item.id, item.type);
        } else {
            addToFavorites(item);
        }
};

 const isFav = isFavorites(item.id, item.type);

 return (
    <button
    onClick={handleClick}
    className={`btn ${isFav ? 'btn-danger' : 'btn-outline-danger'} btn-sm position-absolute top-0 end-0 m-2`}
    style={{zIndex:10}}
    > 
    
    )
    }