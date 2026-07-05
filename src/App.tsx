/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './components/AppRoutes';
import WhatsAppButton from './components/WhatsAppButton';
import CallButton from './components/CallButton';
import AuthModal from './components/AuthModal';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="relative min-h-screen w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-4 flex flex-col font-sans">
        {/* Background Mesh Blobs */}
        <div className="mesh-blob blob-1 fixed pointer-events-none"></div>
        <div className="mesh-blob blob-2 fixed pointer-events-none"></div>
        <div className="mesh-blob blob-3 fixed pointer-events-none"></div>

        <Toaster position="top-center" richColors />
        <AuthModal />
        <Navbar />
        
        <main className="flex-1 w-full relative z-10">
          <AppRoutes />
        </main>

        <Footer />
        <CallButton />
        <WhatsAppButton />
      </div>
    </BrowserRouter>
    </MotionConfig>
  );
}

