/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { memo } from 'react';
import { useScroll } from 'framer-motion';
import { Marquee } from './components/Marquee';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { MenuSection } from './components/MenuSection';
import { MembershipSection } from './components/MembershipSection';
import { IngredientsSection } from './components/IngredientsSection';
import { JournalSection } from './components/JournalSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FooterCTA } from './components/FooterCTA';

const HomeComponent: React.FC = () => {
    const { scrollY } = useScroll();

    return (
        <div className="relative w-full min-h-screen overflow-x-hidden selection:bg-[#881337] selection:text-[#FFF5F7]">
            <main className="relative z-10">

                {/* 1. HERO SECTION */}
                <HeroSection scrollY={scrollY} />

                <div className="relative z-0">
                    <Marquee text="Chữa lành • Hữu cơ • Nghệ thuật • Thượng lưu" />
                </div>

                {/* 2. THE PHILOSOPHY */}
                <PhilosophySection />

                {/* 3. MENU */}
                <MenuSection />

                {/* 4. MEMBERSHIP */}
                <MembershipSection />

                {/* 5. INGREDIENTS STORY */}
                <IngredientsSection />

                {/* 6. JOURNAL */}
                <JournalSection />

                {/* 7. TESTIMONIALS */}
                <TestimonialsSection />

                {/* 8. FOOTER CTA */}
                <FooterCTA />

            </main>
        </div>
    );
};

export default memo(HomeComponent);


