
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef, memo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// --- PARALLAX IMAGE ---
export const ParallaxImage = memo(({ src, alt, className = "" }: { src: string, alt: string, className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        style={{ y, scale }}
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
      />
    </div>
  );
});

ParallaxImage.displayName = 'ParallaxImage';

// --- ARCH IMAGE (Organic Shape) ---
export const ArchImage = memo(({ src, alt, className = "" }: { src: string, alt: string, className?: string }) => {
  return (
    <div className={`overflow-hidden rounded-t-[10rem] rounded-b-3xl ${className}`}>
      <motion.img
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.7 }}
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
      />
    </div>
  );
});

ArchImage.displayName = 'ArchImage';

// --- REVEAL TEXT ---
export const RevealText = memo(({ text, className = "", immediate = false }: { text: string, className?: string, immediate?: boolean }) => {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        initial={{ y: "100%" }}
        whileInView={immediate ? undefined : { y: 0 }}
        animate={immediate ? { y: 0 } : undefined}
        viewport={{ once: false }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="block"
      >
        {text}
      </motion.span>
    </span>
  )
});

RevealText.displayName = 'RevealText';

// --- GLASS CARD ---
export const GlassCard = memo(({ children, className = "", hoverEffect = true }: { children: React.ReactNode, className?: string, hoverEffect?: boolean }) => {
  return (
    <div
      className={`
        bg-white/40 backdrop-blur-2xl border border-white/60 
        shadow-[0_8px_30px_rgb(0,0,0,0.02)] rounded-4xl p-6 md:p-8 relative overflow-hidden
        ${hoverEffect ? 'transition-all duration-500 hover:bg-white/60 hover:shadow-[0_20px_40px_rgba(212,175,55,0.1)] group' : ''}
        ${className}
      `}
    >
      {/* Shine effect on hover */}
      {hoverEffect && (
        <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      )}
      {children}
    </div>
  );
});

GlassCard.displayName = 'GlassCard';

// --- PRIMARY BUTTON ---
export const PrimaryButton = memo(({ children, onClick, icon = true, className = "" }: { children: React.ReactNode, onClick?: () => void, icon?: boolean, className?: string }) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative px-8 py-4 md:px-10 md:py-5 bg-[#881337] text-white rounded-full 
        italic text-base md:text-lg shadow-xl shadow-rose-900/10 overflow-hidden group
        transition-all duration-300 transform hover:scale-105 hover:bg-[#9f1239]
        flex items-center gap-3 justify-center
        ${className}
      `}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
      </span>
      {/* Ripple effect bg */}
      <div className="absolute inset-0 bg-[#D4AF37] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0 opacity-20"></div>
    </button>
  );
});

PrimaryButton.displayName = 'PrimaryButton';

// --- SECTION TITLE ---
export const SectionTitle = memo(({ subtitle, title, center = true, light = false }: { subtitle: string, title: React.ReactNode, center?: boolean, light?: boolean }) => {
  return (
    <div className={`mb-8 md:mb-12 ${center ? 'text-center' : 'text-left'}`}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`font-bold text-xs md:text-sm uppercase mb-3 md:mb-4 flex items-center gap-3 justify-center lg:justify-start ${center ? 'lg:justify-center' : ''}`}
      >
        <span className={`w-8 md:w-12 h-px ${light ? 'bg-rose-200' : 'bg-[#D4AF37]'}`}></span>
        <span className={light ? 'text-rose-200' : 'text-[#D4AF37]'}>{subtitle}</span>
        <span className={`w-8 md:w-12 h-px ${light ? 'bg-rose-200' : 'bg-[#D4AF37]'} ${center ? 'block' : 'hidden'}`}></span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        // Reduced max size from 7xl to 6xl/5xl for better mobile/tablet scaling
        className={`section-title italic text-3xl md:text-5xl lg:text-6xl leading-[1.1] ${light ? 'text-white' : 'text-[#881337]'}`}
      >
        {title}
      </motion.h2>
    </div>
  );
});

SectionTitle.displayName = 'SectionTitle';
