import React from 'react';
import { motion } from 'framer-motion';

const Blog: React.FC = () => {
  const articles = [
    {
      id: 1,
      title: 'Les essentiels du soin de peau pour homme',
      excerpt: 'Découvrez les 5 produits indispensables pour maintenir une peau saine et éclatante au quotidien.',
      image: 'https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800',
      date: '15 août 2025',
      author: 'Alexandre Martin',
      category: 'Conseils',
    },
    {
      id: 2,
      title: 'Comment prendre soin de sa barbe en été',
      excerpt: 'Les températures élevées nécessitent une attention particulière pour garder votre barbe hydratée et disciplinée.',
      image: 'https://images.unsplash.com/photo-1621605810052-80936144d830?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800',
      date: '2 août 2025',
      author: 'Thomas Dupont',
      category: 'Barbe',
    },
    {
      id: 3,
      title: 'Les bienfaits des huiles essentielles pour homme',
      excerpt: 'Intégrez ces huiles naturelles dans votre routine quotidienne pour améliorer votre bien-être et votre apparence.',
      image: 'https://images.unsplash.com/photo-1615887499687-de1417df3394?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=800',
      date: '28 juillet 2025',
      author: 'Julien Bernard',
      category: 'Bien-être',
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Actualités & Conseils</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Restez informé des dernières tendances et conseils en matière de soins cosmétiques pour homme.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="relative overflow-hidden h-48">
                <motion.img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-red-600 text-white text-xs font-bold uppercase px-2 py-1 rounded">
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <span>{article.date}</span>
                  <span className="mx-2">•</span>
                  <span>Par {article.author}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 hover:text-red-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {article.excerpt}
                </p>
                <motion.a 
                  href="#" 
                  className="text-red-600 font-medium inline-flex items-center hover:text-red-700 transition-colors"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  Lire l'article
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="border-2 border-black text-black hover:bg-black hover:text-white px-8 py-3 rounded-md font-medium transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Tous les articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
