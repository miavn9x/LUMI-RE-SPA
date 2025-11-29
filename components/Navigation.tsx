
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useMemo, useCallback, memo } from 'react';
import { Menu, X, Search, Calendar } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

export const Navigation: React.FC = () => {
  const [isHidden, setIsHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [lastY, setLastY] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > lastY && latest > 150) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
    setLastY(latest);
  });

  // Memoize navLinks to prevent re-creation on every render
  const navLinks = useMemo(() => [
    { name: 'Home', path: '/' },
    { name: 'Giới Thiệu', path: '/about' },
    { name: 'Dịch Vụ', path: '/services' },
    { name: 'Sản Phẩm', path: '/products' },
    { name: 'Quy Trình', path: '/routine' },
    { name: 'Blog', path: '/blog' },
  ], []);

  // Memoize navigation handler to prevent re-creation
  const handleNavClick = useCallback((path: string) => {
    setMenuOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate]);

  // Memoize menu toggle handler
  const toggleMenu = useCallback(() => {
    setMenuOpen(prev => !prev);
  }, []);

  return (
    <>
      <motion.nav
        variants={{ visible: { y: 0 }, hidden: { y: '-120%' } }}
        animate={isHidden ? "hidden" : "visible"}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 py-6 pointer-events-none"
      >
        <div className="container mx-auto flex justify-center pointer-events-auto">
          {/* Frosted Glass Bar 
                Responsive Fix: 
                - Mobile/Tablet: w-full or w-auto fit
                - Desktop (lg): min-w-[900px] (Preserved PC UI)
            */}
          <div className="bg-white backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_0_rgba(255,255,255,0.3)] rounded-full px-6 md:px-8 py-3 flex justify-between items-center w-full md:w-[90%] lg:w-auto lg:min-w-[900px] transition-all">

            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer mr-auto md:mr-8 group" onClick={() => handleNavClick('/')}>
              <div className="w-10 h-10 bg-linear-to-br from-[#D4AF37] to-[#B59326] text-white rounded-full flex items-center justify-center font-serif italic text-xl shadow-lg shadow-yellow-900/20 group-hover:scale-110 transition-transform">L</div>
              <span className="font-serif font-bold text-2xl text-[#881337] hidden sm:block text-glow">Lumiére</span>
            </div>

            {/* Desktop Links - Visible only on LG screens (PC) */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.path)}
                    className={`text-sm font-bold uppercase relative group overflow-hidden transition-colors ${isActive ? 'text-[#D4AF37]' : 'text-[#881337] hover:text-[#D4AF37]'}`}
                  >
                    <span className="relative z-10">{link.name}</span>
                    <span className={`absolute bottom-0 left-0 w-full h-px bg-[#D4AF37] transform transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                  </button>
                )
              })}
            </div>

            {/* CTA / Icons */}
            <div className="flex items-center gap-4 pl-6 border-l border-white/20 ml-auto lg:ml-6">
              <button className="text-[#881337] hover:text-[#D4AF37] transition-colors hidden sm:block">
                <Search size={18} />
              </button>
              <button
                onClick={() => handleNavClick('/booking')}
                className="bg-linear-to-r from-[#881337] to-[#9F1239] text-white px-5 py-2.5 md:px-6 md:py-2.5 rounded-full text-xs md:text-sm font-bold uppercase hover:shadow-lg hover:shadow-rose-900/30 transition-all flex items-center gap-2 whitespace-nowrap"
              >
                <Calendar size={14} />
                <span className="hidden md:inline">Đặt Lịch</span>
                <span className="md:hidden">Book</span>
              </button>
            </div>

            {/* Mobile/Tablet Toggle - Visible on screens smaller than LG */}
            <button
              className="lg:hidden text-[#881337] p-2 ml-2"
              onClick={toggleMenu}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay with Rising Bubbles */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-linear-to-b from-[#FFF5F7] to-[#ffe4e6] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Decorative Floating Bubbles */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-rose-300/30 bg-white/20 backdrop-blur-sm"
                initial={{ bottom: -100, left: `${Math.random() * 100}%`, width: Math.random() * 50 + 20, height: Math.random() * 50 + 20 }}
                animate={{ bottom: '120%' }}
                transition={{ duration: 10 + Math.random() * 5, repeat: Infinity, ease: "linear", delay: Math.random() * 2 }}
              />
            ))}

            <div className="flex flex-col gap-6 text-center relative z-10">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  onClick={() => handleNavClick(link.path)}
                  className={`font-serif text-3xl transition-colors italic cursor-pointer ${location.pathname === link.path ? 'text-[#D4AF37]' : 'text-[#881337] hover:text-[#D4AF37]'}`}
                >
                  {link.name}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                onClick={() => handleNavClick('/booking')}
                className="mt-8 bg-[#D4AF37] text-white px-8 py-3 rounded-full text-lg font-serif italic shadow-xl"
              >
                Nhận quà 1.500k
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
