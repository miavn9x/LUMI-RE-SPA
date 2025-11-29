/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle, GlassCard, PrimaryButton } from '../components/UI';
import { FadeInSection } from '../components/Section';
import { X, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ServicesComponent: React.FC = () => {
    const [selectedService, setSelectedService] = useState<number | null>(null);
    const navigate = useNavigate();

    const services = [
        { id: 1, name: "Facial Trẻ Hóa Signature", price: "3.800k", time: "120 phút", desc: "Làm sạch sâu, massage bạch huyết & đắp mặt nạ vàng 24k." },
        { id: 2, name: "Body Glow Ritual", price: "4.500k", time: "120 phút", desc: "Tẩy tế bào chết hoa hồng Himalaya & ủ trắng kén tằm." },
        { id: 3, name: "HydraFacial Cấp Ẩm", price: "2.800k", time: "90 phút", desc: "Công nghệ Detox da & cấp ẩm 8 lớp chuyên sâu." },
        { id: 4, name: "Nail Art Couture", price: "1.500k", time: "90 phút", desc: "Thiết kế móng thủ công & đính đá Swarovski." },
        { id: 5, name: "Trị Liệu Cổ Vai Gáy", price: "950k", time: "60 phút", desc: "Massage đá nóng thư giãn sâu cơ bắp." },
        { id: 6, name: "Gội Đầu Dưỡng Sinh", price: "550k", time: "45 phút", desc: "Thảo dược thiên nhiên & massage huyệt đạo." }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-32 pb-24 bg-[#FFF5F7]"
        >
            <div className="container mx-auto px-6">
                <SectionTitle subtitle="02 • Dịch vụ" title={<>Thư giãn & <span className="italic text-[#D4AF37]">Trẻ hóa</span></>} />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <FadeInSection key={service.id} delay={i * 0.1}>
                            <GlassCard
                                className="h-full flex flex-col justify-between cursor-pointer group"
                                hoverEffect={true}
                            >
                                <div onClick={() => setSelectedService(service.id)}>
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="italic text-2xl text-[#881337] max-w-[70%] group-hover:text-[#D4AF37] transition-colors">{service.name}</h3>
                                        <span className="bg-white border border-rose-100 text-[#881337] text-sm font-bold px-3 py-1 rounded-full">{service.time}</span>
                                    </div>
                                    <p className="text-[#881337]/80 text-base mb-6 leading-relaxed">{service.desc}</p>
                                </div>
                                <div className="flex justify-between items-center border-t border-rose-100 pt-4">
                                    <span className="italic text-xl text-[#D4AF37]">{service.price}</span>
                                    <button onClick={() => navigate('/booking')} className="text-sm font-bold uppercase text-[#881337] hover:text-[#D4AF37] transition-colors">Đặt ngay ➝</button>
                                </div>
                            </GlassCard>
                        </FadeInSection>
                    ))}
                </div>
            </div>

            {/* Simple Service Modal */}
            <AnimatePresence>
                {selectedService && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-60 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setSelectedService(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-3xl p-8 max-w-lg w-full relative border border-rose-100 shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button onClick={() => setSelectedService(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X /></button>
                            <h3 className="italic text-3xl text-[#881337] mb-2">{services.find(s => s.id === selectedService)?.name}</h3>
                            <div className="w-full h-48 bg-rose-50 rounded-xl mb-6 flex items-center justify-center text-4xl">💆‍♀️</div>
                            <p className="text-gray-600 mb-6">{services.find(s => s.id === selectedService)?.desc}</p>
                            <ul className="space-y-2 mb-8 text-base text-gray-500">
                                <li className="flex gap-2"><CheckCircle2 size={16} className="text-[#D4AF37]" /> Miễn phí xông hơi thảo dược</li>
                                <li className="flex gap-2"><CheckCircle2 size={16} className="text-[#D4AF37]" /> Sử dụng mỹ phẩm cao cấp</li>
                                <li className="flex gap-2"><CheckCircle2 size={16} className="text-[#D4AF37]" /> Không gian riêng tư</li>
                            </ul>
                            <PrimaryButton onClick={() => { setSelectedService(null); navigate('/booking'); }}>Đặt lịch ngay</PrimaryButton>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default ServicesComponent;


