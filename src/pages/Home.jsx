import { Link } from 'react-router-dom';
import { CalendarIcon, UserGroupIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg">
        <h1 className="text-4xl font-bold mb-4">
          Bienvenue sur Sport Jérémie
        </h1>
        <p className="text-xl mb-8">
          Découvrez tous les événements sportifs de votre ville
        </p>
        <Link
          to="/events"
          className="bg-white text-blue-600 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors"
        >
          Voir les événements
        </Link>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <CalendarIcon className="h-12 w-12 mx-auto text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Tous les événements</h3>
          <p className="text-gray-600">
            Football, basketball, tennis et plus encore
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <UserGroupIcon className="h-12 w-12 mx-auto text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Créez vos événements</h3>
          <p className="text-gray-600">
            Organisez et partagez vos propres événements
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <MapPinIcon className="h-12 w-12 mx-auto text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Géolocalisation</h3>
          <p className="text-gray-600">
            Trouvez des événements près de chez vous
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center">
        <h2 className="text-2xl font-bold mb-4">Prêt à rejoindre l'aventure ?</h2>
        <Link
          to="/register"
          className="btn-primary inline-block"
        >
          Créer un compte gratuitement
        </Link>
      </section>
    </div>
  );
}