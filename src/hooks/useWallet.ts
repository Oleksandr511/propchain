import { useState, useEffect } from "react";

export const useWallet = () => {
    const [account, setAccount] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isConnecting, setIsConnecting] = useState(false);

    useEffect(() => {
        const checkConnection = async () => {
            if (window.ethereum) {
                try {
                    const accounts: string[] = await window.ethereum.request({
                        method: "eth_accounts"
                    });
                    if (accounts.length > 0) {
                        setAccount(accounts[0]);
                    }
                } catch (err) {
                    console.error("Error checking wallet connection:", err);
                }
            }
        };

        checkConnection();
    }, []);

    useEffect(() => {
        if (window.ethereum) {
            const handleAccountsChanged = (accounts: string[]) => {
                if (accounts.length > 0) {
                    setAccount(accounts[0]);
                    setError(null);
                } else {
                    setAccount(null);
                }
            };

            const handleChainChanged = () => {
                window.location.reload();
            };

            window.ethereum.on?.('accountsChanged', handleAccountsChanged);
            window.ethereum.on?.('chainChanged', handleChainChanged);

            return () => {
                if (window.ethereum) {
                    window.ethereum.removeListener?.('accountsChanged', handleAccountsChanged);
                    window.ethereum.removeListener?.('chainChanged', handleChainChanged);
                }
            };
        }
    }, []);

    const connectMetaMask = async () => {
        if (!window.ethereum) {
            setError("MetaMask is not installed. Please install it: https://metamask.io/");
            return;
        }

        if (isConnecting) return;

        setIsConnecting(true);
        setError(null);

        try {
            const accounts: string[] = await window.ethereum.request({
                method: "eth_requestAccounts"
            });
            if (accounts.length > 0) {
                setAccount(accounts[0]);
            }
        } catch (err: unknown) {
            const errorMessage =
                typeof err === "object" && err !== null && "message" in err
                    ? (err as { message?: string }).message
                    : "Unknown error";
            setError(`Failed to connect wallet: ${errorMessage}`);
        } finally {
            setIsConnecting(false);
        }
    };

    const disconnectWallet = () => {
        setAccount(null);
        setError(null);
    };

    return {
        account,
        error,
        isConnecting,
        connectMetaMask,
        disconnectWallet,
        setError
    };
};