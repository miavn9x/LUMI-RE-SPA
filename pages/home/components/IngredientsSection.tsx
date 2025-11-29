import React, { useRef, useEffect } from 'react';
import { Leaf, ShieldCheck, Feather, Award } from 'lucide-react';
import { ArchImage } from '../../../components/UI';

export const IngredientsSection: React.FC = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Logic for Horizontal Scroll Hijacking (PC Only) - Smooth inertia scroll
    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        const isSmallScreen = window.matchMedia("(max-width: 1024px)").matches;

        if (isTouchDevice || isSmallScreen) {
            return;
        }

        let target = container.scrollLeft;
        let current = container.scrollLeft;
        let rafId: number | null = null;
        let ticking = false;

        const sensitivity = 1.0;   // tweak: >1 faster horizontal movement, <1 slower
        const easing = 0.12;       // tweak: 0.08 very smooth/slow, 0.2 snappier

        const clamp = (v: number, a = 0, b = container.scrollWidth - container.clientWidth) =>
            Math.max(a, Math.min(b, v));

        const update = () => {
            // ease current -> target
            current += (target - current) * easing;
            container.scrollLeft = current;

            if (Math.abs(target - current) > 0.5) {
                rafId = requestAnimationFrame(update);
            } else {
                // small remainder, snap to target and stop
                container.scrollLeft = Math.round(target);
                ticking = false;
                if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            }
        };

        const onWheel = (e: WheelEvent) => {
            const maxScrollLeft = container.scrollWidth - container.clientWidth;
            const atLeftEdge = container.scrollLeft <= 0;
            const atRightEdge = container.scrollLeft >= maxScrollLeft - 1;

            const isScrollingDown = e.deltaY > 0;
            const isScrollingUp = e.deltaY < 0;

            // If user tries to scroll past edges, allow normal page scroll
            if ((isScrollingDown && atRightEdge) || (isScrollingUp && atLeftEdge)) {
                // do nothing -> let event bubble (page will scroll)
                return;
            }

            // We will hijack vertical wheel -> horizontal scroll
            e.preventDefault();

            // accumulate target with sensitivity
            target = clamp(target + e.deltaY * sensitivity);

            if (!ticking) {
                ticking = true;
                rafId = requestAnimationFrame(update);
            }
        };

        container.addEventListener('wheel', onWheel, { passive: false });

        return () => {
            container.removeEventListener('wheel', onWheel);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <section className="relative py-20 md:py-24 bg-[#FFF5F7] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] z-10 overflow-hidden">
            <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center z-0">
                <span className="text-[20vw] italic text-[#881337]">Pure</span>
            </div>

            <div
                ref={scrollContainerRef}
                className="w-full lg:overflow-x-auto pb-16 px-6 lg:snap-x lg:snap-mandatory scroll-smooth [&::-webkit-scrollbar]:h-3 [&::-webkit-scrollbar-thumb]:bg-[#FDA4AF] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-rose-100 touch-pan-x"
            >
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 w-full lg:w-max mx-auto relative z-10 items-center lg:items-stretch">

                    <div className="w-full max-w-2xl lg:max-w-none lg:w-[50vw] shrink-0 lg:snap-center flex flex-col justify-center bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] border border-rose-100 shadow-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/nice-snow.png')] opacity-30 pointer-events-none"></div>

                        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                            <Leaf size={120} className="text-[#881337]" />
                        </div>

                        <div className="relative z-10">
                            <span className="text-[#881337]/70 text-sm font-bold uppercase mb-4 flex items-center gap-2">
                                <ShieldCheck size={16} /> Tiêu chuẩn vàng
                            </span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#881337] mb-6 md:mb-8 leading-none">
                                Pure <br /><span className="italic text-[#D4AF37]">Origins</span>
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <p className="text-base md:text-lg font-light text-[#881337]/90 mb-6 leading-relaxed">
                                        Cam kết minh bạch về nguồn gốc. Mỗi giọt tinh chất là kết quả của 3.000 giờ nghiên cứu và chắt lọc tinh hoa từ những vùng đất trong lành nhất hành tinh.
                                    </p>
                                    <p className="text-sm text-[#881337]/70 leading-relaxed">
                                        Chúng tôi từ chối thỏa hiệp với hóa chất độc hại. Quy trình chiết xuất lạnh <strong>Cryo-Extraction</strong> giúp giữ trọn vẹn 100% hoạt tính sinh học, mang lại hiệu quả vượt trội.
                                    </p>
                                </div>

                                <div className="space-y-6 md:border-l border-rose-200 md:pl-8">
                                    {[{ id: "01", t: "Thu hoạch thủ công", d: "Chỉ hái vào lúc sương sớm." },
                                    { id: "02", t: "Không thử nghiệm động vật", d: "Chứng nhận Leaping Bunny." },
                                    { id: "03", t: "Bao bì bền vững", d: "Thân thiện môi trường." }].map((item) => (
                                        <div key={item.id} className="flex items-start gap-3">
                                            <span className="text-[#D4AF37] font-serif italic text-xl">{item.id}</span>
                                            <div>
                                                <h4 className="font-bold text-[#881337] uppercase text-sm">{item.t}</h4>
                                                <p className="text-sm text-[#881337]/80 mt-1">{item.d}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-[#881337]/10 pt-8 mt-8">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <Feather size={14} className="text-[#D4AF37]" />
                                        <span className="font-serif italic text-lg text-[#881337]">Dr. Elena Vo</span>
                                    </div>
                                    <p className="text-xs font-bold uppercase text-[#D4AF37]">Trưởng bộ phận Nghiên cứu</p>
                                </div>
                                <div className="w-14 h-14 rounded-full border border-[#D4AF37] flex items-center justify-center relative bg-white shadow-sm">
                                    <div className="absolute inset-1 border border-[#D4AF37] rounded-full border-dashed animate-spin-slow"></div>
                                    <Award size={16} className="text-[#881337]" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Cards */}
                    <div className="w-full max-w-md lg:w-[450px] shrink-0 lg:snap-center group">
                        <ArchImage src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80" alt="Rose" className="h-[40vh] md:h-[55vh] shadow-[0_20px_50px_rgba(136,19,55,0.15)]" />
                        <div className="mt-6 text-center bg-white/50 backdrop-blur-sm p-4 rounded-xl">
                            <h3 className="text-2xl font-serif text-[#881337] italic">Damask Rose</h3>
                            <p className="text-[#D4AF37] uppercase text-xs mt-2">Bulgaria • Cấp ẩm sâu</p>
                        </div>
                    </div>

                    <div className="w-full max-w-md lg:w-[450px] shrink-0 lg:snap-center group">
                        <div className="h-[40vh] md:h-[55vh] rounded-[10rem] overflow-hidden shadow-[0_20px_50px_rgba(212,175,55,0.2)]">
                            <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80" alt="Gold" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                        </div>
                        <div className="mt-6 text-center bg-white/50 backdrop-blur-sm p-4 rounded-xl">
                            <h3 className="text-2xl font-serif text-[#881337] italic">24K Gold Nano</h3>
                            <p className="text-[#D4AF37] uppercase text-xs mt-2">Switzerland • Chống lão hóa</p>
                        </div>
                    </div>

                    <div className="w-full max-w-md lg:w-[450px] shrink-0 lg:snap-center group">
                        <ArchImage src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80" alt="Pearl" className="h-[40vh] md:h-[55vh] shadow-[0_20px_50px_rgba(136,19,55,0.15)]" />
                        <div className="mt-6 text-center bg-white/50 backdrop-blur-sm p-4 rounded-xl">
                            <h3 className="text-2xl font-serif text-[#881337] italic">Black Pearl</h3>
                            <p className="text-[#D4AF37] uppercase text-xs mt-2">Tahiti • Trắng sáng</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
