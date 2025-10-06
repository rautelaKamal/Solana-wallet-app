import React from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";

export function Airdrop() {
    const wallet = useWallet();
    const { connection } = useConnection();

    async function sendAirdropToUser() {
        const amount = document.getElementById("airdropAmount").value;
        if (!wallet.publicKey) {
            alert("Connect your wallet first!");
            return;
        }

        try {
            const sig = await connection.requestAirdrop(wallet.publicKey, parseFloat(amount) * 1e9);
            alert("Airdropped SOL. Signature: " + sig);
        } catch (e) {
            alert("Airdrop failed: " + e.message);
        }
    }

    return (
        <div className="airdrop-container">
            <h3>Request SOL Airdrop</h3>
            <input id="airdropAmount" className="airdrop-input" type="text" placeholder="Amount in SOL" />
            <button className="airdrop-button" onClick={sendAirdropToUser}>Send Airdrop</button>
        </div>
    );
}
