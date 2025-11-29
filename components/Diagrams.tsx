
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Clock } from 'lucide-react';

// --- INGREDIENT ABSORPTION VISUALIZER ---
export const IngredientVisualizer: React.FC = () => {
    return (
        <div className="w-full bg-white/50 backdrop-blur-md rounded-3xl border border-rose-100 p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-200 rounded-full blur-[50px] opacity-40"></div>

            <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 space-y-4">
                    <h3 className=" text-2xl text-rose-900">Công Nghệ Thẩm Thấu Kép</h3>
                    <p className="text-rose-800/60 leading-relaxed">
                        Hệ thống dẫn truyền <strong>Micro-Liposome</strong> giúp các hoạt chất đi sâu vào lớp trung bì, không chỉ nằm trên bề mặt da.
                    </p>
                    <div className="flex gap-4 text-sm font-bold text-rose-500 uppercase mt-4">
                        <span className="flex items-center gap-2"><Clock size={14} /> Tác động nhanh</span>
                        <span className="flex items-center gap-2"><Droplets size={14} /> Cấp ẩm sâu</span>
                    </div>
                </div>

                <div className="flex-1 w-full h-48 bg-linear-to-b from-rose-50 to-rose-100 rounded-xl relative border border-white overflow-hidden shadow-inner">
                    {/* Skin Layers */}
                    <div className="absolute top-0 w-full h-1/3 border-b border-rose-200/50 flex items-center justify-center text-[10px] text-rose-400 uppercase">Biểu bì</div>
                    <div className="absolute top-1/3 w-full h-1/3 border-b border-rose-200/50 flex items-center justify-center text-[10px] text-rose-400 uppercase">Trung bì</div>
                    <div className="absolute bottom-0 w-full h-1/3 flex items-center justify-center text-[10px] text-rose-400 uppercase">Hạ bì</div>

                    {/* Particles */}
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-3 h-3 bg-rose-500 rounded-full blur-[1px] shadow-[0_0_5px_#f43f5e]"
                            initial={{ top: '-10%', left: `${20 + Math.random() * 60}%`, opacity: 0 }}
                            animate={{ top: '90%', opacity: [0, 1, 0] }}
                            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

// --- HYDRATION CHART ---
export const HydrationChart: React.FC = () => {
    return (
        <div className="w-full bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-rose-100 flex flex-col items-center">
            <h3 className=" text-3xl text-rose-900 mb-2">Kết Quả Lâm Sàng</h3>
            <p className="text-rose-500 mb-12">Độ ẩm da duy trì trong 24 giờ</p>

            <div className="relative w-full max-w-2xl h-64 flex items-end justify-between px-4 pb-8 border-b border-rose-200">
                {/* Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                    <div className="w-full h-px bg-rose-300"></div>
                    <div className="w-full h-px bg-rose-300"></div>
                    <div className="w-full h-px bg-rose-300"></div>
                </div>

                {/* Data Points */}
                {[
                    { label: '0h', val: 30, color: 'bg-rose-200' },
                    { label: '1h', val: 95, color: 'bg-rose-400' },
                    { label: '4h', val: 85, color: 'bg-rose-400' },
                    { label: '8h', val: 75, color: 'bg-rose-400' },
                    { label: '12h', val: 60, color: 'bg-rose-300' },
                    { label: '24h', val: 50, color: 'bg-rose-300' },
                ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 group relative w-full">
                        <motion.div
                            className={`w-full max-w-[40px] rounded-t-lg ${item.color} opacity-80 group-hover:opacity-100 transition-opacity`}
                            initial={{ height: 0 }}
                            whileInView={{ height: `${item.val}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: idx * 0.1, type: 'spring' }}
                        >
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                {item.val}%
                            </div>
                        </motion.div>
                        <span className="text-xs font-bold text-rose-400 uppercase">{item.label}</span>
                    </div>
                ))}
            </div>

            <div className="mt-6 flex gap-8">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-rose-200 rounded-full"></div>
                    <span className="text-sm text-rose-500">Da thường</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-rose-400 rounded-full"></div>
                    <span className="text-sm text-rose-500">Với Lumiére Serum</span>
                </div>
            </div>
        </div>
    )
}
