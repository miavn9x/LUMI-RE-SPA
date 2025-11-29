
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect, lazy, Suspense, memo } from 'react';
import { Loader } from './components/Loader';
import { AnimatePresence } from 'framer-motion';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';

// Lazy load page components for code-splitting
const Home = lazy(() => import('./pages/home/Home'));
const About = lazy(() => import('./pages/about/About'));
const Services = lazy(() => import('./pages/Services'));
const Products = lazy(() => import('./pages/Products'));
const Routine = lazy(() => import('./pages/Routine'));
const Blog = lazy(() => import('./pages/Blog'));
const Booking = lazy(() => import('./pages/Booking'));

// --- ANIMATED CONTENT WRAPPER (Memoized) ---
const AnimatedContent = memo(() => {
    const location = useLocation();

    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader /></div>}>
            <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/routine" element={<Routine />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/booking" element={<Booking />} />
                    {/* Fallback route to prevent white screen on 404 */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AnimatePresence>
        </Suspense>
    );
});

AnimatedContent.displayName = 'AnimatedContent';

// --- MAIN APP ---
const App: React.FC = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Preload all routes during loader display by triggering imports
        // This warms up the module cache for instant page transitions
        const preloadRoutes = () => {
            // Trigger all route imports in parallel (cached by Vite/browser)
            import('./pages/home/Home');
            import('./pages/about/About');
            import('./pages/Services');
            import('./pages/Products');
            import('./pages/Routine');
            import('./pages/Blog');
            import('./pages/Booking');
        };

        // Start preloading immediately
        preloadRoutes();

        // Hide Loader after 3 seconds (wait for animation to complete)
        const endLoadingTimer = setTimeout(() => {
            setLoading(false);
        }, 3000);

        return () => {
            clearTimeout(endLoadingTimer);
        };
    }, []);

    return (
        <HashRouter>
            <AnimatePresence mode="wait">
                {loading && <Loader />}
            </AnimatePresence>

            {/* Main Content - Only visible after loading */}
            {!loading && (
                <Layout>
                    <AnimatedContent />
                </Layout>
            )}
        </HashRouter>
    );
};

export default App;
