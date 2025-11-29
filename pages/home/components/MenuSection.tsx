
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ServiceHoverItem } from './ServiceHoverItem';

export const MenuSection: React.FC = () => {
    const navigate = useNavigate();
    const [activeImg, setActiveImg] = useState("https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80");

    return (
        <section className="py-20 bg-[#fff0f5] relative overflow-hidden z-10">
            <motion.div
                key={activeImg}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 0.3, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none grayscale mix-blend-multiply"
                style={{ backgroundImage: `url(${activeImg})` }}
            />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 border-b border-[#881337]/20 pb-8">
                    <div>
                        <span className="text-[#D4AF37] font-bold uppercase text-sm mb-2 block">Menu Chọn Lọc</span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl italic text-[#881337]">Liệu trình Đặc trưng</h2>
                    </div>
                    <span className="text-[#881337]/70 text-sm md:text-base hidden md:block">Di chuột để xem chi tiết</span>
                </div>

                <div className="flex flex-col">
                    <ServiceHoverItem
                        id="1"
                        title="Gold Therapy 24K"
                        desc="Liệu trình dát vàng giúp da căng bóng, tăng sinh collagen tức thì."
                        category="Trẻ Hóa"
                        img="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80"
                        setImg={setActiveImg}
                        onClick={() => navigate('/services')}
                    />
                    <ServiceHoverItem
                        id="2"
                        title="Diamond Microderm"
                        desc="Mài da vi điểm kim cương, loại bỏ tế bào chết và thâm nám."
                        category="Tái Tạo"
                        img="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=80"
                        setImg={setActiveImg}
                        onClick={() => navigate('/services')}
                    />
                    <ServiceHoverItem
                        id="3"
                        title="Himalayan Detox"
                        desc="Thải độc toàn thân với đá muối hồng và tinh dầu ấm."
                        category="Body"
                        img="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80"
                        setImg={setActiveImg}
                        onClick={() => navigate('/services')}
                    />
                </div>

                <div className="mt-12 md:mt-16 flex justify-center">
                    <button onClick={() => navigate('/services')} className="border-b border-[#881337] pb-1 text-[#881337] italic text-lg hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
                        Xem tất cả dịch vụ
                    </button>
                </div>
            </div>
        </section>
    );
};
