/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

// --- CONFIGURATION ---
const GOLD_TEXT_GRADIENT =
    "bg-clip-text text-transparent bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#bf953f] bg-[length:200%_auto]";

const SMOOTH_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

// ===============================
//   LOADER 2.4 SECONDS TIMELINE
//   (Optimized for faster UX)
// ===============================

export const Loader: React.FC = () => {
    return (
        <AnimatePresence>
            <motion.div
                key="loader"
                initial={{ opacity: 1 }}
                exit={{
                    opacity: 0,
                    transition: { duration: 1, ease: "easeInOut" }
                }}
                className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-[#2a0a18] overflow-hidden"
            >

                {/* BACKGROUND */}
                <div className="absolute inset-0 bg-linear-to-b from-[#4a0404]/80 to-[#1a0101]" />

                {/* Ambient Light */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }} // 0.8s
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-rose-900/20 blur-[120px] rounded-full"
                />

                <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />


                {/* MAIN BLOCK */}
                <div className="relative z-10 flex flex-col items-center">

                    {/* ORB & DROP */}
                    <div className="relative w-40 h-40 mb-12 flex items-center justify-center">

                        {/* DROP FALL – 0 → 700ms */}
                        <motion.div
                            initial={{ y: -250, height: "120px", opacity: 0 }}
                            animate={{
                                y: 0,
                                height: ["120px", "40px", "0px"],
                                opacity: [0, 1, 0]
                            }}
                            transition={{
                                duration: 0.7,
                                times: [0, 0.85, 1],
                                ease: [0.6, 0.05, 0.9, 0.2]
                            }}
                            className="absolute w-[2px] bg-linear-to-b from-transparent via-[#fcf6ba] to-white blur-[1px]"
                        />

                        {/* FLASH – delay 750ms */}
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: [0, 1.2, 1.5], opacity: [1, 0.5, 0] }}
                            transition={{
                                delay: 0.75,
                                duration: 0.4,
                                ease: "easeOut"
                            }}
                            className="absolute w-full h-full rounded-full bg-radial-gradient from-[#fffec4] to-transparent blur-md mix-blend-screen"
                        />

                        {/* ORB REVEAL – delay 850 → 1450ms */}
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{
                                delay: 0.85,
                                duration: 0.6,
                                ease: SMOOTH_EASE
                            }}
                            className="relative w-full h-full rounded-full flex items-center justify-center"
                        >
                            <div className="absolute inset-0 rounded-full bg-linear-to-br from-white/10 to-transparent backdrop-blur-xl border border-white/10 shadow-[0_0_50px_-10px_rgba(251,245,183,0.15)]" />

                            {/* RING ROTATION (infinite) */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-1 rounded-full border border-dashed border-[#BF953F]/40"
                            />

                            {/* LOGO “L” – delay 1700 → 2900ms */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                transition={{
                                    delay: 1.0,
                                    duration: 0.5,
                                    ease: SMOOTH_EASE
                                }}
                                className="relative flex items-center justify-center w-full h-full"
                            >
                                <motion.div
                                    animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.15, 1] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute w-16 h-20 bg-[#BF953F]/40 blur-2xl rounded-full"
                                />

                                <span
                                    className={`font-serif italic text-8xl ${GOLD_TEXT_GRADIENT} drop-shadow-[0_0_15px_rgba(251,245,183,0.3)]`}
                                >
                                    L
                                </span>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* TEXT SECTION */}
                    <div className="text-center">

                        {/* BRAND – delay 1200ms */}
                        <motion.h1
                            initial={{ y: "50%", opacity: 0, filter: "blur(8px)" }}
                            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                            transition={{
                                delay: 1.2,
                                duration: 0.5,
                                ease: SMOOTH_EASE
                            }}
                            className={`font-serif text-5xl md:text-7xl ${GOLD_TEXT_GRADIENT} mb-4`}
                        >
                            Lumiére Spa
                        </motion.h1>

                        {/* DIVIDER – delay 1500ms */}
                        <motion.div
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            transition={{
                                delay: 1.5,
                                duration: 0.4,
                                ease: SMOOTH_EASE
                            }}
                            className="h-px w-40 md:w-56 mx-auto bg-linear-to-r from-transparent via-[#AA771C] to-transparent mb-6"
                        />

                        {/* SLOGAN – delay 1750ms (ENHANCED VISIBILITY) */}
                        <motion.div
                            initial={{ opacity: 0, y: 5, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                                delay: 1.75,
                                duration: 0.5,
                                ease: "easeOut"
                            }}
                            className="flex flex-col items-center justify-center gap-4"
                        >
                            <div className="flex items-center justify-center gap-4">
                                <motion.div
                                    animate={{
                                        opacity: [0.5, 1, 0.5],
                                        scale: [1, 1.2, 1]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                >
                                    <Sparkles size={18} className="text-[#FBF5B7]" strokeWidth={2} />
                                </motion.div>

                                <motion.span
                                    animate={{
                                        textShadow: [
                                            "0 0 20px rgba(251,245,183,0.6), 0 0 40px rgba(191,149,63,0.4)",
                                            "0 0 30px rgba(251,245,183,0.8), 0 0 60px rgba(191,149,63,0.6)",
                                            "0 0 20px rgba(251,245,183,0.6), 0 0 40px rgba(191,149,63,0.4)"
                                        ]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className={`font-serif italic text-xl md:text-3xl lg:text-4xl tracking-wider lowercase font-semibold ${GOLD_TEXT_GRADIENT} animate-shine`}
                                    style={{
                                        textShadow: "0 0 20px rgba(251,245,183,0.6), 0 0 40px rgba(191,149,63,0.4), 0 2px 4px rgba(0,0,0,0.3)"
                                    }}
                                >
                                    Đánh thức vẻ đẹp nữ hoàng
                                </motion.span>

                                <motion.div
                                    animate={{
                                        opacity: [0.5, 1, 0.5],
                                        scale: [1, 1.2, 1]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: 1
                                    }}
                                >
                                    <Sparkles size={18} className="text-[#FBF5B7]" strokeWidth={2} />
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* FLOATING DUST */}
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{ y: "100vh", x: Math.random() * 100 + "%", opacity: 0 }}
                            animate={{ y: "-10vh", opacity: [0, 0.6, 0] }}
                            transition={{
                                duration: 16 + Math.random() * 10,
                                repeat: Infinity,
                                delay: Math.random() * 5,
                                ease: "linear"
                            }}
                            className="absolute w-[2px] h-[2px] bg-[#FBF5B7] rounded-full blur-[0.5px]"
                        />
                    ))}
                </div>
            </motion.div>
        </AnimatePresence>
    );
};
