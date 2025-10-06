import React from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider, WalletMultiButton, WalletDisconnectButton } from '@solana/wallet-adapter-react-ui';
import { PhantomWalletAdapter } from '@solana/wallet-adapter-wallets';
import { Airdrop } from "./Airdrop";
import './App.css';

// Styles
import '@solana/wallet-adapter-react-ui/styles.css';

function App() {
    const wallets = [new PhantomWalletAdapter()];

    return (
        <div className="App">
            <h1>Solana Wallet App</h1>
            <ConnectionProvider endpoint="https://api.devnet.solana.com">
                <WalletProvider wallets={wallets} autoConnect>
                    <WalletModalProvider>
                        <WalletMultiButton />
                        <WalletDisconnectButton />
                        <div>hi</div>
                        <Airdrop />
                    </WalletModalProvider>
                </WalletProvider>
            </ConnectionProvider>
        </div>
    );
}

export default App;

