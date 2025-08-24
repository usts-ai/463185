import React, { useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import FeaturedProducts from '../components/sections/FeaturedProducts';
import BrandExpertise from '../components/sections/BrandExpertise';
import Testimonials from '../components/sections/Testimonials';
import Blog from '../components/sections/Blog';
import Newsletter from '../components/sections/Newsletter';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Ajout d'un smooth scroll au document
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      {/* Progress bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-red-600 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Header */}
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Featured Products */}
        <FeaturedProducts />

        {/* Brand Expertise */}
        <BrandExpertise />

        {/* Testimonials */}
        <Testimonials />

        {/* Blog Articles */}
        <Blog />

        {/* Newsletter */}
        <Newsletter />
      </main>

      {/* Footer */}
      <Footer />

      {/* Bouton retour en haut de page */}
      <motion.button
        className="fixed bottom-8 right-8 bg-black text-white p-3 rounded-full shadow-lg z-40"
        whileHover={{ scale: 1.1, backgroundColor: '#E60023' }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: scrollYProgress.get() > 0.2 ? 1 : 0 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </div>
  );
};

export default HomePage;
