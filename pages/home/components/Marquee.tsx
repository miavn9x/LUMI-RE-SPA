
import React from 'react';

export const Marquee = ({ text, direction = 1 }: { text: string, direction?: number }) => (
    <div className="relative flex overflow-hidden py-6 md:py-10 mix-blend-multiply opacity-20 pointer-events-none select-none z-0">
        <div className={`flex gap-12 md:gap-20 whitespace-nowrap text-[3rem] md:text-[5rem] lg:text-[6rem] font-serif italic text-rose-400 leading-none will-change-transform transform-gpu ${direction > 0 ? 'animate-marquee' : 'animate-marquee2'}`}>
             <span>{text}</span><span>—</span><span>{text}</span><span>—</span>
        </div>
        <div className={`absolute top-6 md:top-10 flex gap-12 md:gap-20 whitespace-nowrap text-[3rem] md:text-[5rem] lg:text-[6rem] font-serif italic text-rose-400 leading-none will-change-transform transform-gpu ${direction > 0 ? 'animate-marquee2' : 'animate-marquee'}`}>
             <span>{text}</span><span>—</span><span>{text}</span><span>—</span>
        </div>
    </div>
);
