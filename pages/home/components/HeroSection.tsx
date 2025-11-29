
import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton, RevealText } from '../../../components/UI';

interface HeroSectionProps {
    scrollY: MotionValue<number>;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ scrollY }) => {
    const navigate = useNavigate();
    const heroTextY = useTransform(scrollY, [0, 500], [0, 100]);

    return (
        <section className="min-h-[90vh] flex flex-col justify-center pt-24 px-4 md:px-6 relative mb-16 lg:mb-20">
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                {/* Typography Art */}
                <motion.div style={{ y: heroTextY }} className="lg:col-span-7 z-20 order-2 lg:order-1">
                    <div className="flex items-center gap-4 mb-6 md:mb-8 opacity-60">
                        <Sparkles size={16} className="text-[#D4AF37]" />
                        <span className="text-xs md:text-sm font-bold uppercase text-[#881337]">Luxury Spa Experience</span>
                    </div>

                    <h1 className="italic text-[42px] md:text-[64px] lg:text-[96px] leading-[1.1] font-artistic text-[#881337] relative z-20 flex flex-col gap-2">
                        <RevealText text="Đánh thức" immediate={true} />
                        <div className="text-left pl-[120px] italic text-[#D4AF37] mix-blend-multiply">
                            <RevealText text="Vẻ đẹp" immediate={true} />
                        </div>
                        <div className="pl-[240px]">
                            <RevealText text="Nữ hoàng" immediate={true} />
                        </div>
                    </h1>

                    <div className="mt-8 md:mt-12 flex flex-col md:flex-row gap-6 md:gap-8 items-start relative z-20">
                        <p className="text-[#881337] text-base md:text-lg leading-relaxed font-light max-w-sm text-justify border-l-2 border-[#D4AF37] pl-6">
                            Kết hợp tinh hoa nghệ thuật trị liệu và công nghệ sinh học tiên tiến, đánh thức vẻ đẹp tiềm ẩn của làn da bạn.
                        </p>
                        <PrimaryButton onClick={() => navigate('/booking')} icon={true}>Khám phá ngay</PrimaryButton>
                    </div>
                </motion.div>

                {/* Organic Image Shape */}
                <div className="lg:col-span-5 relative h-[40vh] md:h-[50vh] lg:h-[70vh] w-full order-1 lg:order-2 z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, borderRadius: "50%" }}
                        animate={{ opacity: 1, scale: 1, borderRadius: "10rem 10rem 2rem 2rem" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute top-0 right-0 w-full h-full overflow-hidden shadow-[0_40px_80px_rgba(136,19,55,0.15)] will-change-transform"
                    >
                        <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80" alt="Hero" className="w-full h-full object-cover" />
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-md px-6 py-3 md:px-8 md:py-4 rounded-full border border-white shadow-xl z-30"
                    >
                        <div className="flex items-center gap-2">
                            <Star size={16} className="text-[#D4AF37] fill-[#D4AF37]" />
                            <span className="italic text-[15px] md:text-[17px] text-[#881337]">Top 1 Spa 2025</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
