/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle, GlassCard } from '../components/UI';
import { ArrowRight } from 'lucide-react';

const BlogComponent: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-32 pb-24 bg-[#FFF5F7]"
        >
            <div className="container mx-auto px-6">
                <SectionTitle subtitle="Kiến thức" title="Góc làm đẹp" center />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Tại sao da cần HA vào mùa đông?", cat: "Skincare", date: "24/02/2025" },
                        { title: "Review chân thật Serum Rose Quartz", cat: "Review", date: "20/02/2025" },
                        { title: "Top 5 sai lầm khi rửa mặt", cat: "Tips", date: "15/02/2025" },
                        { title: "Cách chọn kem chống nắng cho da dầu", cat: "Tips", date: "10/02/2025" },
                        { title: "Liệu trình trẻ hóa nào tốt nhất?", cat: "Treatment", date: "05/02/2025" },
                        { title: "Detox cơ thể tại nhà", cat: "Lifestyle", date: "01/02/2025" }
                    ].map((post, i) => (
                        <GlassCard key={i} className="group cursor-pointer">
                            <div className="h-48 bg-rose-200 rounded-xl mb-6 overflow-hidden">
                                <div className="w-full h-full bg-rose-300 group-hover:scale-110 transition-transform duration-700"></div>
                            </div>
                            <div className="flex gap-4 text-xs font-bold uppercase text-[#D4AF37] mb-3">
                                <span>{post.cat}</span>
                                <span>•</span>
                                <span>{post.date}</span>
                            </div>
                            <h3 className="font-serif text-xl text-[#881337] mb-4 group-hover:text-[#D4AF37] transition-colors">{post.title}</h3>
                            <span className="text-sm font-bold text-[#881337] flex items-center gap-2">Đọc thêm <ArrowRight size={14} /></span>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default React.memo(BlogComponent);
