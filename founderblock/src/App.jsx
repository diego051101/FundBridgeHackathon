import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '@solana/wallet-adapter-react';
import './App.css';

function App() {
  const { publicKey, connected } = useWallet();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '50px' }}>
      <h1>FounderBlock MVP</h1>
      <WalletMultiButton />
      
      {connected && (
        <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#1a1a1a', borderRadius: '10px', color: 'white' }}>
          <h3>¡Identidad Soberana Conectada!</h3>
          <p>Llave Pública:</p>
          <code style={{ color: '#14F195' }}>{publicKey.toString()}</code>
        </div>
      )}
    </div>
  )
}

export default App;