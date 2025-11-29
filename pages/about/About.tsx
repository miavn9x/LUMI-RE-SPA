import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle, ParallaxImage, ArchImage, RevealText, GlassCard, PrimaryButton } from '../../components/UI';
import { FadeInSection } from '../../components/Section';
import { Star, Heart, Shield, Sparkles, Clock, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutComponent: React.FC = () => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="pb-24"
        >
            {/* 1. HERO SECTION */}
            <section className="relative h-[80vh] md:h-[90vh] overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <ParallaxImage
                        src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop"
                        alt="Lumière Spa Interior"
                        className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
                    <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-[#FFF5F5]" />
                </div>

                <div className="relative z-10 text-center text-white px-6 mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <h1 className="italic text-4xl md:text-7xl lg:text-8xl mb-6 leading-tight">
                            Vẻ đẹp <br className="md:hidden" /> vượt thời gian
                        </h1>
                        <p className="italic text-base md:text-xl uppercase opacity-90 mb-8">
                            Nơi đánh thức nữ hoàng trong bạn
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 2. PHILOSOPHY SECTION */}
            <section className="container mx-auto px-6 py-24">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <ArchImage
                            src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=2070&auto=format&fit=crop"
                            alt="Spa Philosophy"
                            className="h-[600px] shadow-2xl"
                        />
                    </div>
                    <div className="lg:w-1/2">
                        <SectionTitle
                            subtitle="Triết lý của chúng tôi"
                            title={<>Nghệ thuật <span className="italic text-[#D4AF37]">Chữa lành</span></>}
                            center={false}
                        />
                        <div className="space-y-6 text-[#881337]/90 text-lg leading-relaxed">
                            <p>
                                <RevealText text="Tại Lumière, chúng tôi tin rằng vẻ đẹp đích thực bắt nguồn từ sự cân bằng bên trong. Mỗi liệu trình không chỉ là chăm sóc da, mà là một nghi thức chữa lành tâm hồn." />
                            </p>
                            <p>
                                Kết hợp tinh hoa y học cổ truyền phương Đông với công nghệ thẩm mỹ hiện đại từ Hàn Quốc, chúng tôi kiến tạo nên những phác đồ điều trị độc bản, đánh thức vẻ đẹp tiềm ẩn của mỗi người phụ nữ.
                            </p>
                            <div className="pt-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-[#881337]">
                                        <Sparkles size={24} />
                                    </div>
                                    <div>
                                        <h4 className="italic text-xl text-[#881337]">Tinh hoa thiên nhiên</h4>
                                        <p className="text-base text-rose-500">100% nguyên liệu organic cao cấp</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-[#881337]">
                                        <Shield size={24} />
                                    </div>
                                    <div>
                                        <h4 className="italic text-xl text-[#881337]">Công nghệ đỉnh cao</h4>
                                        <p className="text-sm text-rose-500">Thiết bị nhập khẩu chính hãng</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. CORE VALUES */}
            <section className="bg-[#FFF5F5] py-24 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                    <div className="absolute top-10 -left-10 w-96 h-96 bg-rose-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-10 -right-10 w-96 h-96 bg-[#D4AF37] rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <SectionTitle subtitle="Giá trị cốt lõi" title="Lumière Standard" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                        {[
                            { icon: <Heart size={32} />, title: "Tận Tâm", desc: "Phục vụ bằng cả trái tim, coi khách hàng như người thân." },
                            { icon: <Star size={32} />, title: "Đẳng Cấp", desc: "Không gian và dịch vụ chuẩn 5 sao quốc tế." },
                            { icon: <Shield size={32} />, title: "An Toàn", desc: "Quy trình chuẩn y khoa, vô trùng tuyệt đối." },
                            { icon: <Sparkles size={32} />, title: "Hiệu Quả", desc: "Cam kết kết quả điều trị rõ ràng bằng văn bản." }
                        ].map((item, i) => (
                            <FadeInSection key={i} delay={i * 0.1}>
                                <GlassCard className="h-full text-center hover:-translate-y-2 transition-transform duration-500">
                                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-linear-to-br from-[#D4AF37] to-[#AA771C] text-white flex items-center justify-center shadow-lg">
                                        {item.icon}
                                    </div>
                                    <h3 className="italic text-2xl text-[#881337] mb-3">{item.title}</h3>
                                    <p className="text-rose-900/70">{item.desc}</p>
                                </GlassCard>
                            </FadeInSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. TIMELINE & STORY */}
            <section className="py-24 container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16">
                    <div className="lg:w-1/2">
                        <SectionTitle
                            subtitle="Hành trình phát triển"
                            title={<>Dấu ấn <span className="italic text-[#D4AF37]">Vàng son</span></>}
                            center={false}
                        />
                        <div className="relative pl-8 border-l-2 border-rose-200 space-y-12 my-12">
                            {[
                                { year: '2018', title: 'Khởi nguồn', text: 'Lumière Spa được thành lập tại Quận 1, TP.HCM với sứ mệnh mang đến vẻ đẹp chuẩn Hàn cho phụ nữ Việt.' },
                                { year: '2020', title: 'Vươn mình', text: 'Mở rộng chi nhánh thứ 2, lọt Top 10 Spa uy tín nhất Sài Gòn do tạp chí Đẹp bình chọn.' },
                                { year: '2023', title: 'Đột phá', text: 'Nâng cấp toàn bộ hệ thống công nghệ cao, phục vụ hơn 50.000 khách hàng hài lòng.' },
                                { year: '2025', title: 'Kỷ nguyên mới', text: 'Ra mắt dòng sản phẩm độc quyền và mô hình Wellness Spa toàn diện.' }
                            ].map((item, i) => (
                                <FadeInSection key={i} delay={i * 0.2}>
                                    <div className="relative group pl-2">
                                        <span className="absolute -left-[43px] top-2 w-5 h-5 bg-white border-4 border-rose-300 rounded-full group-hover:border-[#D4AF37] group-hover:scale-125 transition-all duration-300 z-10"></span>
                                        <span className="italic text-4xl text-[#D4AF37]/20 absolute -top-4 -left-4 z-0 font-bold select-none">{item.year}</span>
                                        <div className="relative z-10">
                                            <h4 className="italic text-2xl text-[#881337] mb-2 flex items-center gap-3">
                                                {item.year}
                                                <span className="w-8 h-px bg-[#881337]/20"></span>
                                                {item.title}
                                            </h4>
                                            <p className="text-rose-900/70">{item.text}</p>
                                        </div>
                                    </div>
                                </FadeInSection>
                            ))}
                        </div>
                    </div>
                    <div className="lg:w-1/2 relative">
                        <div className="sticky top-32">
                            <div className="relative rounded-4xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
                                <img
                                    src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop"
                                    alt="Spa Story"
                                    className="w-full h-auto"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-[#881337]/80 to-transparent flex items-end p-8">
                                    <p className="text-white italic  text-xl">"Chúng tôi không chỉ làm đẹp, chúng tôi kiến tạo phong cách sống."</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. TEAM SECTION */}
            <section className="bg-[#2a0a18] py-24 text-white">
                <div className="container mx-auto px-6">
                    <SectionTitle subtitle="Đội ngũ chuyên gia" title="Bàn tay vàng" light={true} />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                        {[
                            { name: "Dr. Sarah Nguyễn", role: "Giám đốc chuyên môn", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop" },
                            { name: "Master Lee Jin", role: "Chuyên gia da liễu", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop" },
                            { name: "Therapist Anna Trần", role: "Trưởng bộ phận KTV", img: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=1887&auto=format&fit=crop" }
                        ].map((member, i) => (
                            <FadeInSection key={i} delay={i * 0.2}>
                                <div className="group relative overflow-hidden rounded-2xl">
                                    <div className="aspect-3/4 overflow-hidden">
                                        <img
                                            src={member.img}
                                            alt={member.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                                        <h3 className="italic text-2xl text-[#D4AF37]">{member.name}</h3>
                                        <p className="text-white/80">{member.role}</p>
                                    </div>
                                </div>
                            </FadeInSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. GALLERY */}
            <section className="py-24 container mx-auto px-6">
                <SectionTitle subtitle="Không gian" title="Lumière Sanctuary" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px] mt-12">
                    <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden relative group">
                        <ParallaxImage src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2070&auto=format&fit=crop" alt="Lobby" className="h-full" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500"></div>
                        <div className="absolute bottom-6 left-6 text-white italic text-3xl drop-shadow-lg">Sảnh chính</div>
                    </div>
                    <div className="rounded-2xl overflow-hidden relative group">
                        <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop" alt="Room" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="rounded-2xl overflow-hidden relative group">
                        <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop" alt="Product" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="col-span-2 rounded-2xl overflow-hidden relative group">
                        <ParallaxImage src="https://images.unsplash.com/photo-1519823551278-64ac927ac4bb?q=80&w=1887&auto=format&fit=crop" alt="Relax" className="h-full" />
                        <div className="absolute bottom-6 left-6 text-white italic text-2xl drop-shadow-lg">Phòng thư giãn</div>
                    </div>
                </div>
            </section>

            {/* 7. CALL TO ACTION */}
            <section className="py-24 bg-rose-50">
                <div className="container mx-auto px-6 text-center">
                    <FadeInSection>
                        <h2 className="italic text-4xl md:text-6xl text-[#881337] mb-6">Sẵn sàng tỏa sáng?</h2>
                        <p className="text-xl text-rose-900/60 mb-10 max-w-2xl mx-auto">
                            Hãy để chúng tôi chăm sóc bạn như một nữ hoàng. Đặt lịch ngay hôm nay để nhận ưu đãi đặc biệt.
                        </p>
                        <div className="flex justify-center">
                            <PrimaryButton onClick={() => navigate('/booking')}>
                                Đặt lịch ngay
                            </PrimaryButton>
                        </div>
                    </FadeInSection>
                </div>
            </section>
        </motion.div>
    );
};

// Wrap with memo for performance
export default memo(AboutComponent);