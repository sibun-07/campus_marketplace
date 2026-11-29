import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'sonner';

import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import CreateListingModal from './components/CreateListingModal';
import CreateDemandModal from './components/CreateDemandModal';
import Home from './pages/Home';
import ListingDetail from './pages/ListingDetail';
import Inbox from './pages/Inbox';
import Chat from './pages/Chat';

export default function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSellOpen, setIsSellOpen] = useState(false);
  const [isDemandOpen, setIsDemandOpen] = useState(false);

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col">
          <Toaster richColors position="top-right" />

          <Navbar
            onOpenSell={() => setIsSellOpen(true)}
            onOpenAuth={() => setIsAuthOpen(true)}
          />

          <main className="flex-1">
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    onOpenSell={() => setIsSellOpen(true)}
                    onOpenDemand={() => setIsDemandOpen(true)}
                    onOpenAuth={() => setIsAuthOpen(true)}
                  />
                }
              />
              <Route path="/listing/:id" element={<ListingDetail />} />
              <Route path="/inbox" element={<Inbox />} />
              <Route path="/chat" element={<Chat />} />
            </Routes>
          </main>

          {isAuthOpen && (
            <AuthModal
              isOpen={isAuthOpen}
              onClose={() => setIsAuthOpen(false)}
            />
          )}

          {isSellOpen && (
            <CreateListingModal
              isOpen={isSellOpen}
              onClose={() => setIsSellOpen(false)}
            />
          )}

          {isDemandOpen && (
            <CreateDemandModal
              isOpen={isDemandOpen}
              onClose={() => setIsDemandOpen(false)}
            />
          )}
        </div>
      </Router>
    </AuthProvider>
  );
}