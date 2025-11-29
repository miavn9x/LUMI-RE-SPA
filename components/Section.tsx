/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';

interface FadeInSectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  delay?: number;
}

export const FadeInSection: React.FC<FadeInSectionProps> = ({ children, id, className = "", delay = 0 }) => {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, delay: delay, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
};

export const AuthorCard = ({ name, role, delay }: { name: string, role: string, delay: number }) => {
  return (
    <motion.div
      className="flex flex-col items-center p-6 bg-white rounded-2xl border border-rose-100 shadow-[0_10px_30px_rgba(253,164,175,0.1)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: delay, duration: 0.5 }}
    >
      <div className="w-20 h-20 mb-4 rounded-full bg-rose-100 flex items-center justify-center text-rose-400 font-serif text-2xl font-italic border-4 border-white shadow-sm">
        {name.charAt(0)}
      </div>
      <h4 className="font-serif text-xl text-rose-900 mb-1">{name}</h4>
      <p className="text-xs text-rose-400 font-bold uppercase">{role}</p>
    </motion.div>
  );
};