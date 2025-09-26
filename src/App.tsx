import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Navbar } from './components/Layout/Navbar';
import { HomePage } from './pages/HomePage';
import { ListingsPage } from './pages/ListingsPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { DashboardPage } from './pages/DashboardPage';
import { useWallet } from './hooks/useWallet';
import { WalletModal } from './components/WalletModal/WalletModal';

const AppContent: React.FC = () => {
  const [favorites, setFavorites] = useState(['1', '4']);
  const [isWalletModalOpen, setWalletModalOpen] = useState(false);
  const navigate = useNavigate();
  const { account, error, connectMetaMask, disconnectWallet } = useWallet();

  const handleToggleFavorite = (propertyId: string) => {
    setFavorites(prev =>
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handlePropertyClick = (propertyId: string) => {
    navigate(`/property/${propertyId}`);
  };

  const handleConnectWallet = () => {
    if (!account) {
      setWalletModalOpen(true);
    } else {
      disconnectWallet();
    }
  };

  return (
    <>
      <Navbar
        onConnectWallet={handleConnectWallet}
        walletAddress={account}
      />
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          }
        />
        <Route
          path="/listings"
          element={
            <ListingsPage
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          }
        />
        <Route
          path="/property/:id"
          element={<PropertyDetailPage onToggleFavorite={handleToggleFavorite} />}
        />
        <Route
          path="/favorites"
          element={
            <FavoritesPage
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          }
        />
        <Route
          path="/dashboard"
          element={
            <DashboardPage
              walletConnected={!!account}
              onConnectWallet={handleConnectWallet}
            />
          }
        />
      </Routes>

      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setWalletModalOpen(false)}
        account={account}
        error={error}
        connectMetaMask={() => {
          connectMetaMask();
          if (!error) {
            setTimeout(() => setWalletModalOpen(false), 1500); // Закриваємо після підключення
          }
        }}
      />
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;