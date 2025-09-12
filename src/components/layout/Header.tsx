'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone, Mail, Calendar } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const { scrollY } = useScroll();
  const headerY = useTransform(scrollY, [0, 100], [0, -10]);
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', updateScrolled);
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  const navigation = [
    { name: 'Ana Sayfa', href: '/' },
    { name: 'Hakkımızda', href: '/hakkimizda' },
    { name: 'Hizmetlerimiz', href: '/hizmetlerimiz' },
    { name: 'SSS', href: '/sikca-sorulan-sorular' },
    { name: 'Sözlük', href: '/hukuki-sozluk' },
    { name: 'Blog', href: '/blog' },
    { name: 'İletişim', href: '/iletisim' },
  ];

  return (
    <motion.header 
      style={{ y: headerY, opacity: headerOpacity }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-lg shadow-lg border-b border-slate-200/50' 
          : 'bg-white shadow-md'
      }`}
    >
      {/* Top Bar */}
      <motion.div 
        className={`bg-slate-900/95 text-white transition-all duration-300 ${
          isScrolled ? 'py-1' : 'py-2'
        }`}
        style={{ 
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          background: isScrolled ? 'rgba(15, 23, 42, 0.9)' : 'rgb(15, 23, 42)'
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex space-x-4">
              <motion.a 
                href="tel:+905071129898" 
                className="flex items-center space-x-1 hover:text-slate-300 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <Phone size={14} />
                <span>+90 507 112 98 98</span>
              </motion.a>
              <motion.a 
                href="mailto:info@akpinarhukuk.av.tr" 
                className="flex items-center space-x-1 hover:text-slate-300 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <Mail size={14} />
                <span>info@akpinarhukuk.av.tr</span>
              </motion.a>
            </div>
            <div className="hidden md:block">
              <span>Profesyonel Hukuki Danışmanlık</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/sitelogo.svg"
              alt="Akpınar Hukuk Bürosu"
              width={270}
              height={90}
              className="h-22 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.1, 
                  rotateX: 5,
                  rotateY: 5,
                  z: 10
                }}
                style={{ perspective: 1000 }}
              >
                <Link
                  href={item.href}
                  className="text-slate-700 hover:text-slate-900 font-medium transition-all duration-300 hover:drop-shadow-lg"
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <motion.div
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/randevu"
                className="bg-blue-500 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-600 transition-all duration-300 shadow-lg flex items-center"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Randevu Talep Et
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-slate-900 transition-colors duration-200"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: isMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ 
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0
          }}
          transition={{ 
            duration: 0.4,
            ease: "easeInOut",
            opacity: { duration: 0.2, delay: isMenuOpen ? 0.1 : 0 }
          }}
          className="lg:hidden overflow-hidden border-t border-slate-200"
        >
          <motion.nav 
            initial={{ y: -20 }}
            animate={{ y: isMenuOpen ? 0 : -20 }}
            transition={{ duration: 0.3, delay: isMenuOpen ? 0.2 : 0 }}
            className="flex flex-col space-y-4 pt-6 pb-4 px-2"
          >
            {navigation.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ x: -20, opacity: 0 }}
                animate={{ 
                  x: isMenuOpen ? 0 : -20,
                  opacity: isMenuOpen ? 1 : 0
                }}
                transition={{ 
                  duration: 0.3,
                  delay: isMenuOpen ? 0.1 + (index * 0.05) : 0,
                  ease: "easeOut"
                }}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href={item.href}
                  className="text-slate-700 hover:text-slate-900 font-medium py-2 px-3 rounded-lg hover:bg-slate-50 transition-all duration-200 block"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ 
                x: isMenuOpen ? 0 : -20,
                opacity: isMenuOpen ? 1 : 0
              }}
              transition={{ 
                duration: 0.3,
                delay: isMenuOpen ? 0.1 + (navigation.length * 0.05) : 0,
                ease: "easeOut"
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-4"
            >
              <Link
                href="/randevu"
                className="bg-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-all duration-300 text-center flex items-center justify-center shadow-lg hover:shadow-xl"
                onClick={() => setIsMenuOpen(false)}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Randevu Talep Et
              </Link>
            </motion.div>
          </motion.nav>
        </motion.div>
      </div>
    </motion.header>
  );
}