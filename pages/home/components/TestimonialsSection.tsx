
import React from 'react';
import { Star } from 'lucide-react';
import { GlassCard, SectionTitle } from '../../../components/UI';

export const TestimonialsSection: React.FC = () => {
    return (
        <section className="py-20 md:py-24 container mx-auto px-6 overflow-hidden relative z-10">
                <div className="text-center mb-12 relative z-10">
                <SectionTitle subtitle="Lumiére Lovers" title="Khách hàng nói gì" center />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                    <div className="md:col-span-1 md:translate-y-20">
                    <GlassCard className="p-6!">
                        <div className="flex text-[#D4AF37] mb-4 gap-1"><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/></div>
                        <p className="text-[#881337]/80 text-base md:text-lg italic  leading-relaxed mb-6">"Lần đầu tiên mình thấy da mình căng bóng như vậy. Không gian thật sự chữa lành."</p>
                        <div className="mt-4 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-rose-200 bg-[url('https://randomuser.me/api/portraits/women/44.jpg')] bg-cover"></div>
                            <span className="text-sm font-bold uppercase text-[#881337]">Thảo Nhi</span>
                        </div>
                    </GlassCard>
                    </div>
                    
                    <div className="md:col-span-1">
                    <div className="bg-[#881337] p-6 rounded-4xl shadow-2xl text-white transform hover:-translate-y-2 transition-transform">
                        <div className="flex text-[#D4AF37] mb-4 gap-1"><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/></div>
                        <p className="italic text-base md:text-lg leading-relaxed">"Mọi thứ đều hoàn hảo. Từ mùi hương đến kỹ thuật của nhân viên."</p>
                        <div className="mt-4 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#D4AF37] bg-[url('https://randomuser.me/api/portraits/women/68.jpg')] bg-cover"></div>
                            <p className="text-xs md:text-sm text-[#D4AF37] uppercase tracking-widest">Minh Hằng</p>
                        </div>
                    </div>
                    </div>

                    <div className="md:col-span-1 md:translate-y-12">
                    <GlassCard className="p-6!">
                        <div className="flex text-[#D4AF37] mb-4 gap-1"><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/><Star size={12} fill="currentColor"/></div>
                        <p className="text-[#881337] italic text-base md:text-lg leading-relaxed">"Gói hội viên đáng giá từng đồng. Mình đã giới thiệu cho cả gia đình."</p>
                        <div className="mt-4 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-rose-200 bg-[url('https://randomuser.me/api/portraits/women/90.jpg')] bg-cover"></div>
                            <span className="text-sm font-bold uppercase text-[#881337]">Lan Khuê</span>
                        </div>
                    </GlassCard>
                    </div>
                </div>
        </section>
    );
};
