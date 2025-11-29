
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useEffect, useState, memo, useCallback } from 'react';
import { Navigation } from './Navigation';
import { useLocation, Link } from 'react-router-dom';
import { ArrowUp, X, Gift, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- POPUP VOUCHER (Memoized) ---
const VoucherPopup = memo(() => {
    const [show, setShow] = useState(false);

    const handleClose = useCallback(() => setShow(false), []);

    useEffect(() => {
        const timer = setTimeout(() => setShow(true), 15000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 50 }}
                    className="fixed bottom-8 right-8 z-80 max-w-sm w-full"
                >
                    <div className="bg-white/90 backdrop-blur-xl border border-rose-200 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                        <button onClick={handleClose} className="absolute top-2 right-2 text-rose-300 hover:text-rose-500"><X size={18} /></button>
                        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-[#D4AF37] to-rose-400"></div>

                        <div className="flex gap-4 items-start">
                            <div className="bg-rose-100 p-3 rounded-full text-rose-500">
                                <Gift size={24} />
                            </div>
                            <div>
                                <h4 className="italic font-bold text-[#881337] text-lg mb-1">Quà tặng đặc biệt!</h4>
                                <p className="text-sm text-gray-600 mb-3">Đặt lịch trong hôm nay để nhận Mini Facial (30') + Serum 10ml.</p>
                                <button
                                    onClick={handleClose}
                                    className="text-xs font-bold uppercase text-white bg-[#881337] px-4 py-2 rounded-full hover:bg-[#D4AF37] transition-colors"
                                >
                                    Nhận ngay
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
});

VoucherPopup.displayName = 'VoucherPopup';

// --- MAIN LAYOUT ---
export const Layout = ({ children }: { children: React.ReactNode }) => {
    const { pathname } = useLocation();

    // Scroll to top on route change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="min-h-screen text-[#4A4A4A] overflow-x-hidden selection:bg-rose-200 selection:text-rose-900 flex flex-col">
            <Navigation />
            <VoucherPopup />

            <main className="grow">
                {children}
            </main>

            {/* PROFESSIONAL FOOTER DESIGN */}
            <footer className="bg-[#1a050b] text-[#FFF5F7] pt-20 pb-10 border-t border-[#881337]/20 relative overflow-hidden z-20">
                {/* Decorative Background */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
                <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-[#D4AF37] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">

                        {/* Column 1: Brand Identity */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-linear-to-br from-[#D4AF37] to-[#B59326] text-[#2a0a18] rounded-full flex items-center justify-center italic text-xl shadow-lg">L</div>
                                <span className="italic font-bold text-3xl text-white">Lumiére</span>
                            </div>
                            <p className="text-base leading-relaxed text-white/80 font-light max-w-xs">
                                Nâng niu vẻ đẹp Á Đông bằng sự kết hợp hoàn hảo giữa công nghệ sinh học và tinh hoa thảo dược.
                            </p>
                            <div className="flex gap-4 pt-2">
                                <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#2a0a18] hover:border-[#D4AF37] transition-all"><Instagram size={16} /></a>
                                <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#2a0a18] hover:border-[#D4AF37] transition-all"><Facebook size={16} /></a>
                                <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#2a0a18] hover:border-[#D4AF37] transition-all"><Twitter size={16} /></a>
                            </div>
                        </div>

                        {/* Column 2: Explore */}
                        <div>
                            <h4 className="italic text-xl text-[#D4AF37] mb-6 ">Khám phá</h4>
                            <ul className="space-y-3 text-base font-light text-white/90">
                                <li><Link to="/about" className="hover:text-[#D4AF37] transition-colors inline-block hover:translate-x-1 duration-300">Về chúng tôi</Link></li>
                                <li><Link to="/services" className="hover:text-[#D4AF37] transition-colors inline-block hover:translate-x-1 duration-300">Dịch vụ & Bảng giá</Link></li>
                                <li><Link to="/products" className="hover:text-[#D4AF37] transition-colors inline-block hover:translate-x-1 duration-300">Bộ sưu tập sản phẩm</Link></li>
                                <li><Link to="/routine" className="hover:text-[#D4AF37] transition-colors inline-block hover:translate-x-1 duration-300">Routine cá nhân</Link></li>
                                <li><Link to="/blog" className="hover:text-[#D4AF37] transition-colors inline-block hover:translate-x-1 duration-300">Journal làm đẹp</Link></li>
                            </ul>
                        </div>

                        {/* Column 3: Contact */}
                        <div>
                            <h4 className="italic text-xl text-[#D4AF37] mb-6 ">Liên hệ</h4>
                            <ul className="space-y-4 text-base font-light text-white/90">
                                <li className="flex items-start gap-3">
                                    <MapPin size={16} className="text-[#D4AF37] mt-1 shrink-0" />
                                    <span>123 Đường Hoa Hồng, Quận 1,<br />TP. Hồ Chí Minh</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone size={16} className="text-[#D4AF37] shrink-0" />
                                    <span>1900 123 456</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail size={16} className="text-[#D4AF37] shrink-0" />
                                    <span>support@lumierespa.vn</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Clock size={16} className="text-[#D4AF37] mt-1 shrink-0" />
                                    <span>09:00 - 20:00 (Hàng ngày)</span>
                                </li>
                            </ul>
                        </div>

                        {/* Column 4: Newsletter */}
                        <div>
                            <h4 className="italic text-xl text-[#D4AF37] mb-6 ">Đăng ký nhận tin</h4>
                            <p className="text-base font-light text-white/80 mb-4">
                                Nhận ưu đãi độc quyền và bí quyết làm đẹp mới nhất.
                            </p>
                            <form className="relative">
                                <input
                                    type="email"
                                    placeholder="Email của bạn..."
                                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-[#D4AF37] focus:bg-white/10 transition-all text-white placeholder:text-white/20"
                                />
                                <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#D4AF37] text-[#2a0a18] p-2 rounded-md hover:bg-white transition-colors flex items-center justify-center">
                                    <ArrowRight size={16} />
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm font-light text-white/60 uppercase">
                        <p>© 2025 <a href="https://mia9x.id.vn" className="text-inherit hover:text-inherit no-underline cursor-default">LUMIÉRE SPA</a>. ALL RIGHTS RESERVED.</p>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-[#D4AF37] transition-colors">Điều khoản</a>
                            <a href="#" className="hover:text-[#D4AF37] transition-colors">Bảo mật</a>
                            <a href="#" className="hover:text-[#D4AF37] transition-colors">Sitemap</a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Back to Top Button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed bottom-8 left-8 p-3 bg-white/80 backdrop-blur border border-rose-100 rounded-full text-[#881337] hover:bg-[#881337] hover:text-white transition-all z-40 hidden md:flex shadow-xl group"
                aria-label="Back to top"
            >
                <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
            </button>
        </div>
    );
};
