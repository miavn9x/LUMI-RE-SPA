
import React from 'react';
import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';

export const MembershipSection: React.FC = () => {
    return (
        <section className="py-20 md:py-24 px-6 bg-[#2a0a18] text-[#FFF5F7] relative overflow-hidden z-20">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37] rounded-full mix-blend-overlay filter blur-[150px] opacity-20"></div>

            <div className="container mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-1/2">
                    <div className="inline-flex items-center gap-2 border border-[#D4AF37]/50 rounded-full px-4 py-2 mb-6">
                        <Crown size={14} className="text-[#D4AF37]" />
                        <span className="text-[#D4AF37] text-[10px] md:text-xs font-bold uppercase">Lumiére Elite Club</span>
                    </div>
                   <h2 className="text-3xl md:text-5xl italic font-bold mb-8 text-white">
    Đặc quyền <br /> 
    <span className="font-artistic text-[#D4AF37] text-4xl md:text-6xl">Thượng lưu</span>
</h2>

                    <ul className="space-y-6 mb-10">
                        <li className="flex items-center gap-4 text-base font-light opacity-90">
                            <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></span>
                            Giảm 20% trọn đời mọi dịch vụ
                        </li>
                        <li className="flex items-center gap-4 text-base font-light opacity-90">
                            <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></span>
                            Phòng Private VIP không giới hạn
                        </li>
                        <li className="flex items-center gap-4 text-base font-light opacity-90">
                            <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"></span>
                            Quà tặng sinh nhật trị giá 5.000k
                        </li>
                    </ul>
                    <button className="bg-[#D4AF37] text-[#2a0a18] px-8 py-3 rounded-full font-bold uppercase hover:bg-white transition-colors text-sm">
                        Đăng ký Hội Viên
                    </button>
                </div>

                <div className="lg:w-1/2 w-full perspective-1000">
                    <motion.div
                        whileHover={{ rotateY: 10, rotateX: -5 }}
                        className="w-full max-w-md mx-auto aspect-[1.586/1] bg-linear-to-br from-[#1a1a1a] to-black rounded-2xl border border-[#D4AF37]/30 shadow-2xl relative overflow-hidden p-6 md:p-8 flex flex-col justify-between"
                    >
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
                        <div className="flex justify-between items-start">
                            <span className="font-serif font-bold text-xl md:text-2xl text-[#D4AF37]">Lumiére</span>
                            <Crown className="text-[#D4AF37] opacity-50" size={32} />
                        </div>
                        <div>
                            <div className="flex gap-4 mb-4">
                                <div className="w-10 h-7 md:w-12 md:h-8 bg-[#D4AF37]/20 rounded flex items-center justify-center border border-[#D4AF37]/30"></div>
                            </div>
                            <p className="font-mono text-[#D4AF37]/90 text-base md:text-lg">0000 1234 5678 9000</p>
                            <div className="flex justify-between items-end mt-4">
                                <p className="uppercase text-[10px] md:text-xs text-[#D4AF37]/50">Gia nhập 2025</p>
                                <p className="font-serif italic text-[#D4AF37]">V.I.P</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
