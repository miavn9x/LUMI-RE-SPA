/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle, GlassCard, PrimaryButton } from '../components/UI';
import { MapPin, Phone, Instagram } from 'lucide-react';

const BookingComponent: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-32 pb-24 relative"
        >
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-20 left-10 text-9xl opacity-5 rotate-12">🌸</div>
                <div className="absolute bottom-20 right-10 text-9xl opacity-5 -rotate-12">🌿</div>
            </div>

            <div className="container mx-auto px-6">
                <GlassCard className="max-w-4xl mx-auto p-8 md:p-16 text-center border-white/50 bg-linear-to-br from-white/80 to-rose-50/80 shadow-[0_20px_60px_rgba(136,19,55,0.1)]">
                    <SectionTitle subtitle="Đặt lịch" title="Bạn đã sẵn sàng tỏa sáng?" />
                    <p className="mb-8 text-[#881337]/90 font-light text-lg">Để lại thông tin để nhận tư vấn và quà tặng trị giá <span className="font-bold text-[#D4AF37]">1.500k</span></p>

                    <form className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8 text-left">
                        <div className="space-y-1">
                            <label className="text-sm font-bold uppercase text-[#881337]">Họ và tên</label>
                            <input type="text" className="w-full p-4 bg-white border border-rose-100 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-bold uppercase text-[#881337]">Số điện thoại</label>
                            <input type="tel" className="w-full p-4 bg-white border border-rose-100 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-bold uppercase text-[#881337]">Dịch vụ</label>
                            <select className="w-full p-4 bg-white border border-rose-100 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-[#881337]">
                                <option>Chọn dịch vụ quan tâm</option>
                                <option>Chăm sóc da mặt</option>
                                <option>Massage thư giãn</option>
                                <option>Tư vấn sản phẩm</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-bold uppercase text-[#881337]">Ngày mong muốn</label>
                            <input type="date" className="w-full p-4 bg-white border border-rose-100 rounded-xl focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] text-[#881337]" />
                        </div>
                        <div className="col-span-1 md:col-span-2 flex items-center gap-2">
                            <input type="checkbox" id="consult" className="accent-[#881337] w-5 h-5" />
                            <label htmlFor="consult" className="text-base text-[#881337]">Tôi muốn nhận tư vấn Routine miễn phí</label>
                        </div>
                    </form>
                    <PrimaryButton>Gửi Thông Tin & Nhận Voucher</PrimaryButton>
                </GlassCard>

                {/* Footer Info */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center gap-2 text-[#881337]">
                        <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mb-2"><MapPin className="text-[#D4AF37]" /></div>
                        <p className="font-bold">123 Đường Hoa Hồng</p>
                        <p className="text-base opacity-70">Q.1, TP.HCM</p>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-[#881337]">
                        <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mb-2"><Phone className="text-[#D4AF37]" /></div>
                        <p className="font-bold">1900 123 456</p>
                        <p className="text-base opacity-70">Hotline 24/7</p>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-[#881337]">
                        <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center mb-2"><Instagram className="text-[#D4AF37]" /></div>
                        <p className="font-bold">@lumiere.spa</p>
                        <p className="text-base opacity-70">Follow us</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default React.memo(BookingComponent);
