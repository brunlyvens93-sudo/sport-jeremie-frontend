import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  HomeIcon, 
  CalendarIcon, 
  HeartIcon, 
  PlusCircleIcon,
  UserCircleIcon 
} from '@heroicons/react/24/outline';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-blue-600">⚽ Sport Jérémie</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/" className="nav-link">
              <HomeIcon className="h-5 w-5" />
              <span>Accueil</span>
            </Link>
            
            <Link to="/events" className="nav-link">
              <CalendarIcon className="h-5 w-5" />
              <span>Événements</span>
            </Link>

            {isAuthenticated ? (
              <>
                <Link to="/favorites" className="nav-link">
                  <HeartIcon className="h-5 w-5" />
                  <span>Favoris</span>
                </Link>
                
                <Link to="/create-event" className="nav-link">
                  <PlusCircleIcon className="h-5 w-5" />
                  <span>Créer</span>
                </Link>

                <div className="relative group">
                  <button className="nav-link">
                    <UserCircleIcon className="h-5 w-5" />
                    <span>{user?.username}</span>
                  </button>
                  
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block z-50">
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Déconnexion
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="nav-link">
                  Connexion
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Inscription
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}