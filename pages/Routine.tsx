/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/UI';
import { RoutineBuilder } from '../components/RoutineBuilder';
import { IngredientVisualizer, HydrationChart } from '../components/Diagrams';

const RoutineComponent: React.FC = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-32 pb-24 bg-linear-to-b from-[#FFF5F7] to-white"
        >
            <div className="container mx-auto px-6 space-y-24">
                <section className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2">
                        <SectionTitle subtitle="04 • Cá nhân hóa" title={<>Xây dựng quy trình <br /> <span className="italic text-[#D4AF37]">Của riêng bạn</span></>} center={false} />
                        <p className="text-[#881337]/80 text-lg mb-8">
                            Mỗi làn da là một câu chuyện riêng. Hãy để Lumière giúp bạn tìm ra công thức hoàn hảo nhất thông qua bài trắc nghiệm 3 bước đơn giản.
                        </p>
                        <ul className="space-y-4 mb-8">
                            {['Phân tích loại da miễn phí', 'Đề xuất sản phẩm phù hợp', 'Nhận voucher 20% cho lần đầu'].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-[#881337]">
                                    <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-white flex items-center justify-center text-sm">✓</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:w-1/2 w-full">
                        <RoutineBuilder />
                    </div>
                </section>

                <section>
                    <SectionTitle subtitle="Công nghệ" title="Hiệu quả chuyên sâu" center />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                        <IngredientVisualizer />
                        <HydrationChart />
                    </div>
                </section>
            </div>
        </motion.div>
    );
};

export default React.memo(RoutineComponent);