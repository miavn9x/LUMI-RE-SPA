
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlassCard, ParallaxImage, SectionTitle } from '../../../components/UI';

export const PhilosophySection: React.FC = () => {
    const navigate = useNavigate();

    return (
        <section className="py-20 md:py-24 container mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center relative gap-12 lg:gap-16">
                <div className="lg:w-1/2 z-20">
                    <SectionTitle subtitle="Triết lý" title={<>Vẻ đẹp là sự <span className="font-artistic text-[#D4AF37] text-4xl md:text-6xl ml-2">Cân bằng</span></>} center={false} />

                    <div className="relative">
                        <div className="absolute -left-8 top-0 bottom-0 w-px bg-linear-to-b from-[#D4AF37] to-transparent"></div>
                        <p className="text-base md:text-lg text-[#881337]/80 font-light leading-relaxed mb-8 pl-8">
                            Tại Lumiére, chúng tôi không chỉ điều trị bề mặt. Chúng tôi lắng nghe ngôn ngữ của làn da, kết hợp <span className="font-bold">công nghệ sinh học</span> và <span className="font-bold">đôi tay nghệ nhân</span> để tạo nên những liệu trình độc bản.
                        </p>
                        <div className="pl-8">
                            <button onClick={() => navigate('/about')} className="group flex items-center gap-3 text-[#881337] font-bold uppercase text-xs md:text-sm hover:text-[#D4AF37] transition-colors">
                                Tìm hiểu câu chuyện
                                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2 relative w-full">
                    <motion.div whileHover={{ scale: 0.98 }} className="relative z-10 w-full md:w-4/5 ml-auto">
                        <ParallaxImage src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80" alt="Philosophy" className="rounded-[4rem] rounded-tr-none aspect-4/5 object-cover shadow-2xl" />
                    </motion.div>
                    <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-10 w-2/3 md:w-1/2 z-20">
                        <GlassCard className="p-4! md:p-6! rounded-4xl!">
                            <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80" className="w-full h-24 md:h-32 object-cover rounded-xl mb-4" alt="Detail" />
                            <p className="italic text-center text-[#881337] text-base md:text-lg">"Chữa lành từ bên trong"</p>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </section>
    );
};
