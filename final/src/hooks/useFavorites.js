import { useFavoritesContext } from '../context/FavoritesContext'

/** Business hook for favorites: list + add/remove/toggle + note editing. */
export default function useFavorites() {
  const context = useFavoritesContext()
  if (!context) throw new Error('useFavorites must be used inside <FavoritesProvider>')
  return { ...context, count: context.favorites.length }
}
