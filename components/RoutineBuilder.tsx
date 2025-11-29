
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, PrimaryButton } from './UI';
import { Check, RefreshCw } from 'lucide-react';

interface Question {
    id: number;
    text: string;
    options: string[];
}

const questions: Question[] = [
    {
        id: 1,
        text: "Loại da của bạn là gì?",
        options: ["Da khô", "Da dầu", "Hỗn hợp", "Nhạy cảm"]
    },
    {
        id: 2,
        text: "Vấn đề bạn quan tâm nhất?",
        options: ["Mụn", "Lão hóa", "Sạm nám", "Cấp ẩm"]
    },
    {
        id: 3,
        text: "Độ tuổi của bạn?",
        options: ["Dưới 20", "20 - 30", "30 - 40", "Trên 40"]
    }
];

export const RoutineBuilder: React.FC = () => {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<string[]>([]);
    const [showResult, setShowResult] = useState(false);

    const handleAnswer = (answer: string) => {
        const newAnswers = [...answers, answer];
        setAnswers(newAnswers);

        if (step < questions.length - 1) {
            setStep(step + 1);
        } else {
            setShowResult(true);
        }
    };

    const resetQuiz = () => {
        setStep(0);
        setAnswers([]);
        setShowResult(false);
    };

    return (
        <GlassCard className="w-full min-h-[400px] flex items-center justify-center p-8 md:p-12">
            <AnimatePresence mode="wait">
                {!showResult ? (
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="w-full max-w-lg"
                    >
                        <div className="mb-6 flex items-center justify-between text-rose-400 text-sm font-bold uppercase">
                            <span>Bước {step + 1}/{questions.length}</span>
                            <span>Trắc nghiệm da</span>
                        </div>

                        <h3 className="text-3xl font-serif text-rose-950 mb-8 leading-tight">
                            {questions[step].text}
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {questions[step].options.map((option, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleAnswer(option)}
                                    className="p-4 rounded-xl border border-rose-200 text-rose-800 hover:bg-rose-100 hover:border-rose-400 transition-all text-left flex items-center justify-between group"
                                >
                                    {option}
                                    <span className="w-4 h-4 rounded-full border border-rose-300 group-hover:bg-rose-400 transition-colors"></span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center w-full"
                    >
                        <h3 className="text-2xl font-serif text-rose-950 mb-2">Quy trình gợi ý cho bạn</h3>
                        <p className="text-rose-500 mb-8 italic">Dựa trên: {answers.join(", ")}</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            {['Sữa rửa mặt', 'Toner Hoa Hồng', 'Serum Cấp Ẩm', 'Kem Dưỡng'].map((item, i) => (
                                <div key={i} className="bg-white/50 p-4 rounded-xl border border-rose-100">
                                    <div className="text-2xl mb-2">0{i + 1}</div>
                                    <div className="font-bold text-rose-900 text-sm">{item}</div>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-center gap-4">
                            <PrimaryButton>Đặt Lịch Tư Vấn</PrimaryButton>
                            <button onClick={resetQuiz} className="p-4 rounded-full border border-rose-200 text-rose-500 hover:bg-rose-50">
                                <RefreshCw size={20} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </GlassCard>
    );
};
