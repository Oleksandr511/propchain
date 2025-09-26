import React from "react";
import { X, Wallet } from "lucide-react";

interface WalletModalProps {
    isOpen: boolean;
    onClose: () => void;
    account: string | null;
    error: string | null;
    connectMetaMask: () => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({
    isOpen,
    onClose,
    account,
    error,
    connectMetaMask
}) => {
    if (!isOpen) return null;

    const formatAddress = (address: string) => {
        return address.slice(0, 6) + '...' + address.slice(-4);
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border border-white/20 p-6 min-w-[400px] max-w-md w-full">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Connect Wallet</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {account ? (
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                            <span className="text-emerald-700 font-medium">Wallet Connected</span>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-sm font-medium text-gray-600 mb-2">Connected Address:</p>
                            <p className="font-mono text-gray-900 break-all">{formatAddress(account)}</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors"
                        >
                            Done
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <p className="text-gray-600 mb-6">Choose a wallet to connect to this app:</p>

                        <button
                            onClick={connectMetaMask}
                            className="w-full flex items-center space-x-3 p-4 border-2 border-gray-200 hover:border-orange-500 hover:bg-orange-50 rounded-lg transition-all duration-200 group"
                        >
                            <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-orange-600 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
                                <Wallet className="w-6 h-6 text-white" />
                            </div>
                            <div className="text-left">
                                <div className="font-semibold text-gray-900">MetaMask</div>
                                <div className="text-sm text-gray-600">Connect using browser wallet</div>
                            </div>
                        </button>

                        {!window.ethereum && (
                            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <p className="text-sm text-yellow-800 mb-2">MetaMask not installed?</p>
                                <a
                                    href="https://metamask.io/download/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-blue-600 hover:text-blue-700 underline"
                                >
                                    Install MetaMask →
                                </a>
                            </div>
                        )}
                    </div>
                )}

                {error && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                )}
            </div>
        </div>
    );
};