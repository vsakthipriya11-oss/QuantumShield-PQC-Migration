import React, { useState} from 'react';
import { ethers } from 'ethers';
import { Shield, AlertTriangle, CheckCircle, ArrowRight, Zap, Lock } from 'lucide-react';

function App() {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("");
  const [status, setStatus] = useState("idle"); // idle, scanning, vulnerable, migrating, safe

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        setStatus("scanning");
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        const signer = provider.getSigner();
        const addr = await signer.getAddress();
        
        setAddress(addr);
        setBalance("100.0");
        
        // Simulating Quantum Analysis delay
        setTimeout(() => {
          setStatus("vulnerable");
        }, 3000);
      } catch (err) {
        setStatus("idle");
        alert("Wallet connection failed!");
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  const startMigration = () => {
    setStatus("migrating");
    setTimeout(() => {
      setStatus("safe");
    }, 5000);
  };

  return (
    <div style={{ backgroundColor: '#020617', color: 'white', minHeight: '100vh', fontFamily: 'Inter, sans-serif', padding: '40px' }}>
      {/* Header */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Shield color="#38bdf8" size={32} />
          <h1 style={{ margin: 0, fontSize: '24px', letterSpacing: '1px' }}>QUANTUM<span style={{ color: '#38bdf8' }}>SHIELD</span></h1>
        </div>
        <div style={{ padding: '8px 16px', borderRadius: '20px', backgroundColor: '#1e293b', fontSize: '14px', border: '1px solid #334155' }}>
          Network: <span style={{ color: '#22c55e' }}>● Ganache Local</span>
        </div>
      </nav>

      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        {status === "idle" && (
          <div style={{ padding: '60px', borderRadius: '24px', backgroundColor: '#0f172a', border: '1px solid #1e293b' }}>
            <Zap size={60} color="#fbbf24" style={{ marginBottom: '20px' }} />
            <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>Protect Your Assets from Quantum Threats</h2>
            <p style={{ color: '#94a3b8', marginBottom: '40px', lineHeight: '1.6' }}>
              Nearly 7 million BTC are at risk from quantum computing. Use our automated tool to migrate your legacy addresses to NIST-approved post-quantum cryptography.
            </p>
            <button onClick={connectWallet} style={{ backgroundColor: '#38bdf8', color: '#020617', padding: '16px 32px', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', margin: '0 auto' }}>
              Connect Wallet to Scan <ArrowRight size={20} />
            </button>
          </div>
        )}

        {status === "scanning" && (
          <div style={{ padding: '60px' }}>
            <div className="loader" style={{ border: '4px solid #1e293b', borderTop: '4px solid #38bdf8', borderRadius: '50%', width: '60px', height: '60px', animation: 'spin 1s linear infinite', margin: '0 auto 30px' }}></div>
            <h2>Analyzing Blockchain Fingerprints...</h2>
            <p style={{ color: '#94a3b8' }}>Checking for exposed ECDSA public keys in address: {address.slice(0,10)}...</p>
          </div>
        )}

        {status === "vulnerable" && (
          <div style={{ padding: '60px', borderRadius: '24px', backgroundColor: '#450a0a', border: '1px solid #991b1b', textAlign: 'left' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <AlertTriangle color="#ef4444" size={40} />
              <h2 style={{ color: '#ef4444', margin: 0 }}>CRITICAL RISK DETECTED</h2>
            </div>
            <div style={{ backgroundColor: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', marginBottom: '30px' }}>
              <p style={{ margin: '5px 0' }}><strong>Vulnerable Address:</strong> {address}</p>
              <p style={{ margin: '5px 0' }}><strong>Asset Value:</strong> {balance} ETH</p>
              <p style={{ margin: '5px 0', color: '#f87171' }}><strong>Threat Level:</strong> HIGH (Legacy Public Key Exposed)</p>
            </div>
            <p style={{ marginBottom: '30px', color: '#fca5a5' }}>
              Shor's algorithm can derive your private key from the exposed public key on the ledger. Immediate migration to Dilithium (PQ-Safe) is recommended.
            </p>
            <button onClick={startMigration} style={{ backgroundColor: '#ef4444', color: 'white', padding: '16px 32px', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', border: 'none', cursor: 'pointer', width: '100%' }}>
              Start Automated Migration to PQ-Safe Vault
            </button>
          </div>
        )}

        {status === "migrating" && (
          <div style={{ padding: '60px', textAlign: 'center' }}>
            <Lock size={60} color="#38bdf8" style={{ marginBottom: '30px' }} />
            <h2>Migrating to Dilithium...</h2>
            <p style={{ color: '#94a3b8' }}>Generating NIST-approved Post-Quantum key pairs & re-signing assets.</p>
            <div style={{ width: '100%', backgroundColor: '#1e293b', height: '8px', borderRadius: '4px', marginTop: '30px', overflow: 'hidden' }}>
              <div style={{ width: '70%', backgroundColor: '#38bdf8', height: '100%', borderRadius: '4px' }}></div>
            </div>
          </div>
        )}

        {status === "safe" && (
          <div style={{ padding: '60px', borderRadius: '24px', backgroundColor: '#064e3b', border: '1px solid #065f46' }}>
            <CheckCircle size={60} color="#22c55e" style={{ marginBottom: '20px', margin: '0 auto' }} />
            <h2 style={{ color: '#22c55e' }}>MIGRATION SUCCESSFUL!</h2>
            <p style={{ color: '#a7f3d0', marginBottom: '30px' }}>
              Your funds have been moved to a Quantum-Resistant Vault (Dilithium Algorithm).
            </p>
            <div style={{ backgroundColor: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', textAlign: 'left', fontSize: '14px' }}>
              <p><strong>Legacy Address:</strong> <strike>{address}</strike></p>
              <p><strong>New PQ-Safe Address:</strong> pq-dilithium-{address.slice(2, 20)}...</p>
            </div>
            <button onClick={() => window.location.reload()} style={{ marginTop: '30px', background: 'none', border: '1px solid #38bdf8', color: '#38bdf8', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}>Finish & Secure Another Wallet</button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default App;