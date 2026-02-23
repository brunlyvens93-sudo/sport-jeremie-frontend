import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../config/axios';
import { CalendarIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const response = await axios.get('/favorites/');
      setFavorites(response.data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Mes favoris</h1>
      
      {favorites.length === 0 ? (
        <p className="text-center text-gray-500">
          Vous n'avez pas encore d'événements favoris
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((fav) => (
            <Link to={`/events/${fav.event.id}`} key={fav.id} className="card">
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2">{fav.event.title}</h2>
                <p className="text-gray-600 mb-4 line-clamp-2">{fav.event.description}</p>
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    {new Date(fav.event.date).toLocaleDateString('fr-FR')} à {fav.event.time}
                  </div>
                  <div className="flex items-center">
                    <MapPinIcon className="h-4 w-4 mr-2" />
                    {fav.event.location}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
} 
