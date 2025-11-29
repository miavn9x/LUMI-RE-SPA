
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const ServiceHoverItem = ({ title, desc, category, img, setImg, id, onClick }: { title: string, desc: string, category: string, img: string, setImg: (s: string) => void, id: string, onClick: () => void }) => {
    return (
        <motion.div
            className="group relative border-b border-[#881337]/10 py-6 md:py-8 cursor-pointer transition-colors hover:bg-white/40"
            onMouseEnter={() => setImg(img)}
            onClick={onClick}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center relative z-10">
                <div className="flex items-start gap-4 md:gap-8 w-full md:w-2/3">
                    <span className="text-sm md:text-base font-bold text-[#881337] opacity-50 mt-2">0{id}</span>
                    <div>
                        {/* Font size optimized: Reduced from 6xl to 3xl/4xl/5xl for better balance */}
                        <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-[#881337] group-hover:italic group-hover:translate-x-4 transition-all duration-500 mb-2">
                            {title}
                        </h3>
                        <p className="text-[#881337]/80 text-sm md:text-base font-light line-clamp-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-0 md:translate-y-2 group-hover:translate-y-0">
                            {desc}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-1/3 justify-between md:justify-end mt-4 md:mt-0 opacity-100 md:opacity-50 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm md:text-base font-bold uppercase tracking-widest text-[#D4AF37]">{category}</span>
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-[#881337]/20 flex items-center justify-center group-hover:bg-[#881337] group-hover:text-white transition-all">
                        <ArrowUpRight size={16} />
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
