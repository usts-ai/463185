import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Simulation d'envoi d'email
      setTimeout(() => {
        setIsSubmitted(true);
        setEmail('');
      }, 500);
    }
  };

  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-black to-gray-900 rounded-2xl overflow-hidden shadow-xl">
          <div className="flex flex-col md:flex-row">
            <motion.div
              className="w-full md:w-1/2 p-8 md:p-12 text-white"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Rejoignez notre communauté</h2>
              <div className="w-12 h-1 bg-red-600 mb-6"></div>
              <p className="text-gray-300 mb-6">
                Inscrivez-vous pour recevoir en avant-première nos nouveaux produits, 
                conseils exclusifs et offres spéciales réservées à nos abonnés.
              </p>
              
              {isSubmitted ? (
                <motion.div 
                  className="bg-green-600 bg-opacity-20 border border-green-500 text-green-300 rounded-md p-4"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p>Merci pour votre inscription ! Surveillez votre boîte de réception.</p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="Votre adresse email"
                      className="bg-white bg-opacity-10 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600 border border-gray-700 flex-grow"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <motion.button
                      type="submit"
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md font-medium transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      S'inscrire
                    </motion.button>
                  </div>
                </form>
              )}
              
              <div className="mt-8 text-sm text-gray-400">
                <p className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Nous respectons votre vie privée. Désabonnez-vous à tout moment.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              className="w-full md:w-1/2 relative overflow-hidden h-64 md:h-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800" 
                alt="Collection cosmétique homme" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30" />
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="bg-black bg-opacity-75 p-6 rounded-lg text-center max-w-xs">
                  <p className="text-white text-lg font-semibold mb-2">Recevez 10% de réduction</p>
                  <p className="text-gray-300 text-sm">Sur votre première commande en vous inscrivant dès maintenant</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
