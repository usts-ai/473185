import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Aliment {
  id: number;
  nom: string;
  categorie: string;
  dateAjout: string;
  dateExpiration: string;
  joursRestants: number;
  image: string;
  quantite: string;
}

const HomePage: React.FC = () => {
  const [aliments, setAliments] = useState<Aliment[]>([
    {
      id: 1,
      nom: 'Poulet',
      categorie: 'Viande',
      dateAjout: '2024-01-15',
      dateExpiration: '2024-02-15',
      joursRestants: 12,
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop',
      quantite: '500g'
    },
    {
      id: 2,
      nom: 'Saumon',
      categorie: 'Poisson',
      dateAjout: '2024-01-20',
      dateExpiration: '2024-02-05',
      joursRestants: 3,
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop',
      quantite: '300g'
    },
    {
      id: 3,
      nom: 'Brocolis',
      categorie: 'Légumes',
      dateAjout: '2024-01-18',
      dateExpiration: '2024-02-10',
      joursRestants: 8,
      image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=400&h=300&fit=crop',
      quantite: '250g'
    },
    {
      id: 4,
      nom: 'Glace Vanille',
      categorie: 'Dessert',
      dateAjout: '2024-01-10',
      dateExpiration: '2024-03-10',
      joursRestants: 35,
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
      quantite: '500ml'
    },
    {
      id: 5,
      nom: 'Pain de mie',
      categorie: 'Boulangerie',
      dateAjout: '2024-01-22',
      dateExpiration: '2024-01-29',
      joursRestants: 1,
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
      quantite: '1 paquet'
    }
  ]);

  const [showNotification, setShowNotification] = useState(true);
  const [showSinistreModal, setShowSinistreModal] = useState(false);

  const alimentsUrgents = aliments.filter(a => a.joursRestants <= 3);
  const totalAliments = aliments.length;

  const handleRetirerAliment = (id: number) => {
    setAliments(aliments.filter(a => a.id !== id));
  };

  const handlePrendrePhoto = () => {
    // Simulation de prise de photo
    const nouveauAliment: Aliment = {
      id: Date.now(),
      nom: 'Nouvel aliment',
      categorie: 'Autre',
      dateAjout: new Date().toISOString().split('T')[0],
      dateExpiration: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      joursRestants: 30,
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop',
      quantite: '1 unité'
    };
    setAliments([nouveauAliment, ...aliments]);
  };

  const handleDeclarerSinistre = () => {
    setShowSinistreModal(true);
    setTimeout(() => {
      setShowSinistreModal(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-lg border-b border-blue-100"
      >
        <div className="max-w-md mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 sm:space-x-3"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-lg sm:text-xl font-bold">❄️</span>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Mon Congélateur
                </h1>
                <p className="text-xs text-gray-500">{totalAliments} aliments</p>
              </div>
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg"
            >
              <span className="text-base sm:text-lg">⚙️</span>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Notifications */}
      <AnimatePresence>
        {showNotification && alimentsUrgents.length > 0 && (
          <motion.div
            initial={{ x: -400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -400, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="max-w-md mx-auto px-4 pt-4"
          >
            <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="text-2xl"
                  >
                    ⚠️
                  </motion.div>
                  <div>
                    <p className="text-white font-bold text-sm">
                      {alimentsUrgents.length} aliment{alimentsUrgents.length > 1 ? 's' : ''} à consommer rapidement
                    </p>
                    <p className="text-white/80 text-xs">
                      Expiration dans moins de 3 jours
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => setShowNotification(false)}
                  className="text-white text-xl"
                >
                  ✕
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section Photo */}
      <div className="max-w-md mx-auto px-4 pt-6 pb-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePrendrePhoto}
            className="w-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
          >
            <motion.div
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-20"
              style={{
                backgroundSize: '200% 200%',
              }}
            />
            <div className="relative z-10 flex flex-col items-center space-y-3 sm:space-y-4">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
              >
                <span className="text-3xl sm:text-4xl">📷</span>
              </motion.div>
              <div className="text-center">
                <h2 className="text-white text-xl sm:text-2xl font-bold mb-1 sm:mb-2">
                  Scanner le congélateur
                </h2>
                <p className="text-white/80 text-xs sm:text-sm">
                  Prendre une photo pour ajouter des aliments
                </p>
              </div>
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Statistiques */}
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg border border-blue-100"
          >
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-blue-600">{totalAliments}</p>
              <p className="text-xs text-gray-600 mt-1">Total</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg border border-orange-100"
          >
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-orange-600">{alimentsUrgents.length}</p>
              <p className="text-xs text-gray-600 mt-1">Urgents</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-lg border border-green-100"
          >
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-green-600">
                {aliments.filter(a => a.joursRestants > 7).length}
              </p>
              <p className="text-xs text-gray-600 mt-1">Sûrs</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Liste des aliments */}
      <div className="max-w-md mx-auto px-4 py-4 pb-28 sm:pb-24">
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="text-base sm:text-lg font-bold text-gray-800 mb-4"
        >
          Mes aliments
        </motion.h3>
        <div className="space-y-3">
          <AnimatePresence>
            {aliments.map((aliment, index) => (
              <motion.div
                key={aliment.id}
                initial={{ opacity: 0, x: -50, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 50, scale: 0.9 }}
                transition={{
                  delay: index * 0.1,
                  type: 'spring',
                  stiffness: 100,
                }}
                whileHover={{ scale: 1.01, y: -2 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
              >
                <div className="flex">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 relative overflow-hidden">
                    <img
                      src={aliment.image}
                      alt={aliment.nom}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="min-w-0 flex-1">
                          <h4 className="font-bold text-gray-800 text-sm sm:text-base truncate">{aliment.nom}</h4>
                          <p className="text-xs text-gray-500">{aliment.categorie}</p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.2, rotate: 90 }}
                          whileTap={{ scale: 0.8 }}
                          onClick={() => handleRetirerAliment(aliment.id)}
                          className="text-gray-400 hover:text-red-500 text-lg ml-2 flex-shrink-0"
                        >
                          ✕
                        </motion.button>
                      </div>
                      <div className="mt-2 flex items-center space-x-2">
                        <span className="text-xs text-gray-500">Quantité: {aliment.quantite}</span>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between flex-wrap gap-2">
                      <motion.div
                        className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                          aliment.joursRestants <= 3
                            ? 'bg-red-100 text-red-700'
                            : aliment.joursRestants <= 7
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                        whileHover={{ scale: 1.1 }}
                      >
                        {aliment.joursRestants} jour{aliment.joursRestants > 1 ? 's' : ''} restant{aliment.joursRestants > 1 ? 's' : ''}
                      </motion.div>
                      <span className="text-xs text-gray-400">
                        Exp: {new Date(aliment.dateExpiration).toLocaleDateString('fr-FR', {
                          day: '2-digit',
                          month: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Bouton Déclaration Sinistre */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 100 }}
        className="fixed bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 max-w-md w-full px-4 z-40"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDeclarerSinistre}
          className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-2xl shadow-2xl flex items-center justify-center space-x-2 text-sm sm:text-base"
        >
          <span className="text-lg sm:text-xl">🚨</span>
          <span>Déclarer un sinistre</span>
        </motion.button>
      </motion.div>

      {/* Modal Sinistre */}
      <AnimatePresence>
        {showSinistreModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowSinistreModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 1 }}
                  className="text-6xl mb-4"
                >
                  ✅
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Sinistre déclaré
                </h3>
                <p className="text-gray-600 mb-4">
                  Votre déclaration a été envoyée à votre assureur avec la liste de {totalAliments} aliment{totalAliments > 1 ? 's' : ''}.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowSinistreModal(false)}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 px-6 rounded-xl w-full"
                >
                  Fermer
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="max-w-md mx-auto px-4 py-6 mt-8 border-t border-gray-200"
      >
        <div className="flex items-center justify-center space-x-6">
          <motion.a
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            href="#"
            className="text-gray-400 hover:text-blue-500 text-2xl"
          >
            📱
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            href="#"
            className="text-gray-400 hover:text-blue-500 text-2xl"
          >
            📧
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            href="#"
            className="text-gray-400 hover:text-blue-500 text-2xl"
          >
            ℹ️
          </motion.a>
        </div>
        <p className="text-center text-xs text-gray-500 mt-4">
          © 2024 Mon Congélateur - Gestion intelligente
        </p>
      </motion.footer>
    </div>
  );
};

export default HomePage;
