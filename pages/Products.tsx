/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle, PrimaryButton } from '../components/UI';
import { Star } from 'lucide-react';

const ProductsComponent: React.FC = () => {
    // Memoize filter buttons to avoid re-creation
    const filterButtons = useMemo(() => ['Tất cả', 'Dưỡng ẩm', 'Trị mụn', 'Chống lão hóa'], []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-32 pb-24 bg-white"
        >
            <section className="container mx-auto px-6">
                <SectionTitle subtitle="03 • Bộ sưu tập" title="Tinh hoa Dưỡng da" center />

                {/* Filter Tabs (Mock) */}
                <div className="flex justify-center gap-4 mb-12 flex-wrap">
                    {filterButtons.map((filter, i) => (
                        <button key={i} className={`px-6 py-2 rounded-full text-base font-bold uppercase border transition-all ${i === 0 ? 'bg-[#881337] text-white border-[#881337]' : 'bg-white text-[#881337] border-rose-100 hover:border-[#881337]'}`}>
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="h-[500px] w-full relative">
                        <div className="absolute inset-0 bg-linear-to-b from-rose-50 to-white rounded-[3rem] overflow-hidden border border-rose-100 shadow-2xl flex items-center justify-center">
                            {/* Product Image Placeholder */}
                            <div className="w-64 h-64 bg-linear-to-br from-rose-200 via-pink-100 to-rose-50 rounded-full flex items-center justify-center shadow-xl">
                                <div className="text-8xl">💎</div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="inline-block px-3 py-1 bg-rose-100 text-[#881337] text-sm font-bold uppercase rounded-sm">Best Seller 2025</div>
                        <h3 className="italic text-5xl text-[#881337]">Rose Quartz Serum</h3>
                        <p className="text-[#881337]/90 text-lg leading-relaxed font-light">
                            Tinh chất phục hồi da ban đêm với chiết xuất hoa hồng đá & vàng 24k. Giúp da căng bóng, mờ thâm và tăng sinh collagen tự nhiên chỉ sau 14 ngày.
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-rose-50 rounded-xl border border-rose-100 hover:border-[#D4AF37] transition-colors">
                                <h4 className="font-bold text-[#881337] mb-1">Niacinamide</h4>
                                <p className="text-base text-rose-600">Làm sáng & thu nhỏ lỗ chân lông</p>
                            </div>
                            <div className="p-4 bg-rose-50 rounded-xl border border-rose-100 hover:border-[#D4AF37] transition-colors">
                                <h4 className="font-bold text-[#881337] mb-1">Hyaluronic Acid</h4>
                                <p className="text-base text-rose-600">Cấp ẩm đa tầng</p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-center pt-4">
                            <PrimaryButton>Mua Ngay • 2.850k</PrimaryButton>
                            <button className="w-12 h-12 rounded-full border border-rose-200 flex items-center justify-center text-[#881337] hover:bg-rose-50 transition-colors">
                                <Star size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

export default React.memo(ProductsComponent);