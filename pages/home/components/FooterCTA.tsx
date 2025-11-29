
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../../../components/UI';
import { Sparkles } from 'lucide-react';

export const FooterCTA: React.FC = () => {
    const navigate = useNavigate();

    return (
        <section className="min-h-[50vh] md:min-h-[60vh] flex flex-col items-center justify-center relative bg-[#881337] text-[#FFF5F7] rounded-t-[3rem] md:rounded-t-[4rem] mt-16 overflow-hidden z-10">
            {/* Decorative Background Elements */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#D4AF37] rounded-full blur-[120px] opacity-10 pointer-events-none"></div>

            <div className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col gap-2 md:gap-4">

                {/* Top Text - Aligned Left/Start */}
                <div className="flex flex-col items-start self-start md:pl-12 opacity-90">
                    <span className="text-[#D4AF37] font-bold uppercase text-xs md:text-sm mb-3 flex items-center gap-2">
                        <Sparkles size={12} /> Bắt đầu hành trình
                    </span>
                    <h2 className="italic text-3xl md:text-5xl lg:text-6xl font-light text-[#FFF5F7] leading-tight">
                        Bạn đã sẵn sàng
                    </h2>
                </div>

                {/* Bottom Text - Aligned Right/End */}
                <div className="self-end md:pr-12 mt-2">
                    <h2 className="italic text-5xl md:text-7xl lg:text-[7rem] text-[#D4AF37] leading-tight drop-shadow-2xl">
                        Tỏa sáng?
                    </h2>
                </div>

                {/* Button - Centered */}
                <div className="mx-auto mt-10 md:mt-12">
                    <PrimaryButton
                        onClick={() => navigate('/booking')}
                        className="bg-[#FFF5F7]! text-[#881337]! hover:bg-[#D4AF37]! hover:text-[#FFF5F7]! text-sm px-8 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.2)] border border-white/20"
                    >
                        Đặt Lịch Ngay
                    </PrimaryButton>
                </div>
            </div>
        </section>
    );
};
