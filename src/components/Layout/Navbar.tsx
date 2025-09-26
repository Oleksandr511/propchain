import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Wallet, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onConnectWallet: () => void;
  walletAddress: string | null; 
}

export const Navbar: React.FC<NavbarProps> = ({ onConnectWallet, walletAddress }) => {
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const formatAddress = (address: string) => {
    return address.slice(0, 6) + '...' + address.slice(-4);
  };

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                PropChain
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${isActive('/') ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}>Home</Link>
            <Link to="/listings" className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${isActive('/listings') ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}>Listings</Link>
            <Link to="/favorites" className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${isActive('/favorites') ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}>Favorites</Link>
            <Link to="/dashboard" className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${isActive('/dashboard') ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-blue-600'}`}>Dashboard</Link>
          </div>

          <div className="flex items-center space-x-4">
            {walletAddress ? (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                >
                  <Wallet className="w-4 h-4" />
                  <span className="hidden sm:block">{formatAddress(walletAddress)}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs text-gray-500">Connected Wallet</p>
                      <p className="font-mono text-sm text-gray-900">{formatAddress(walletAddress)}</p>
                    </div>
                    <button
                      onClick={() => {
                        onConnectWallet(); 
                        setShowDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Disconnect Wallet
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onConnectWallet}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 bg-gradient-to-r from-blue-600 to-emerald-500 text-white hover:from-blue-700 hover:to-emerald-600 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Wallet className="w-4 h-4" />
                <span className="hidden sm:block">Connect Wallet</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </nav>
  );
};