
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SectionTitle } from '../../../components/UI';

export const JournalSection: React.FC = () => {
    const navigate = useNavigate();

    return (
        <section className="py-20 md:py-24 container mx-auto px-6 z-10 relative overflow-hidden">
            <div className="flex justify-between items-end mb-12">
                <SectionTitle
                    subtitle="Lumiére Journal"
                    title={<>{'Kiến thức'.normalize('NFC')} <span className="italic text-[#D4AF37]">Làm đẹp</span></>}
                    center={false}
                />
                <button onClick={() => navigate('/blog')} className="hidden md:flex items-center gap-3 text-[#881337] text-xs font-bold uppercase group">
                    Xem tất cả
                    <span className="w-8 h-px bg-[#881337] group-hover:w-16 transition-all duration-300"></span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                <div className="lg:col-span-7 group cursor-pointer" onClick={() => navigate('/blog')}>
                    <div className="relative overflow-hidden rounded-4xl mb-6 shadow-2xl">
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                        <div className="aspect-16/10 overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1200&q=80"
                                alt="Featured"
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                            />
                        </div>
                        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-6 py-2 rounded-full text-[#881337] text-xs font-bold uppercase z-20 shadow-lg">
                            Editor's Pick
                        </div>
                    </div>
                    <div className="pr-0 md:pr-8">
                        <h3 className="text-2xl md:text-3xl lg:text-4xl italic text-[#881337] mb-4 leading-[1.1] group-hover:italic transition-all duration-300">
                            Bí mật của làn da <br /><span className="text-[#D4AF37]">Glass Skin</span> chuẩn Hàn
                        </h3>
                        <p className="text-[#881337]/80 text-base md:text-lg font-light line-clamp-3 max-w-xl leading-relaxed">
                            Không cần 10 bước cầu kỳ. Khám phá quy trình tối giản 7 bước dưỡng da buổi tối giúp cấp ẩm sâu.
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-center gap-8">
                    {[
                        { title: "Tại sao nên dùng Retinol vào mùa đông?", cat: "Treatment", date: "24 Feb", img: "https://images.unsplash.com/photo-1556228552-523cd1146251?auto=format&fit=crop&w=600&q=80" },
                        { title: "5 Bước massage nâng cơ Gua Sha tại nhà", cat: "Technique", date: "20 Feb", img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80" },
                        { title: "Detox cơ thể: Thực đơn 7 ngày thanh lọc", cat: "Lifestyle", date: "15 Feb", img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=80" }
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4 md:gap-6 group cursor-pointer items-center border-b border-[#881337]/10 pb-6 last:border-0 last:pb-0" onClick={() => navigate('/blog')}>
                            <div className="w-20 h-20 md:w-24 md:h-24 shrink-0 overflow-hidden rounded-xl shadow-md">
                                <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <div className="flex flex-col justify-center">
                                <div className="flex items-center gap-3 mb-2 opacity-60">
                                    <span className="text-[#D4AF37] font-bold uppercase text-sm">{item.cat}</span>
                                    <span className="w-1 h-1 rounded-full bg-[#881337]"></span>
                                    <span className="text-[10px] text-[#881337] italic">{item.date}</span>
                                </div>
                                <h4 className="italic text-base md:text-lg text-[#881337] leading-snug group-hover:text-[#D4AF37] transition-colors line-clamp-2">
                                    {item.title}
                                </h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
