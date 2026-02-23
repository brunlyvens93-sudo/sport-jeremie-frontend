import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from '../config/axios';
import { CalendarIcon, MapPinIcon, UserIcon, HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const response = await axios.get(`/events/${id}/`);
      setEvent(response.data);
      setIsFavorite(response.data.is_favorite);
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Événement non trouvé');
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async () => {
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour ajouter aux favoris');
      navigate('/login');
      return;
    }

    try {
      if (isFavorite) {
        await axios.delete(`/events/${id}/favorite/`);
        setIsFavorite(false);
        toast.success('Retiré des favoris');
      } else {
        await axios.post(`/events/${id}/favorite/`);
        setIsFavorite(true);
        toast.success('Ajouté aux favoris');
      }
    } catch (error) {
      toast.error('Une erreur est survenue');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!event) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-3xl font-bold">{event.title}</h1>
          <button
            onClick={toggleFavorite}
            className="text-red-500 hover:text-red-600 transition-colors"
          >
            {isFavorite ? (
              <HeartIconSolid className="h-8 w-8" />
            ) : (
              <HeartIcon className="h-8 w-8" />
            )}
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center text-gray-600">
            <CalendarIcon className="h-5 w-5 mr-2" />
            {new Date(event.date).toLocaleDateString('fr-FR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })} à {event.time}
          </div>

          <div className="flex items-center text-gray-600">
            <MapPinIcon className="h-5 w-5 mr-2" />
            {event.location} - {event.address}
          </div>

          <div className="flex items-center text-gray-600">
            <UserIcon className="h-5 w-5 mr-2" />
            Organisé par {event.created_by?.username}
          </div>
        </div>

        <div className="border-t pt-6">
          <h2 className="text-xl font-semibold mb-4">Description</h2>
          <p className="text-gray-700 whitespace-pre-line">{event.description}</p>
        </div>

        {event.max_participants > 0 && (
          <div className="border-t pt-6 mt-6">
            <p className="text-gray-600">
              Nombre maximum de participants : {event.max_participants}
            </p>
          </div>
        )}
      </div>
    </div>
  );
} 
