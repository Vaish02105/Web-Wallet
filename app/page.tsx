import Link from 'next/link';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1 className={styles.title}>
          NovaWallet v1.3
        </h1>
        <p className={styles.subtitle}>
          A secure, client-side multi-chain wallet that supports multiple blockchains. 
          Your keys never leave your device, ensuring maximum security and privacy.
        </p>
        
        <div className={styles.features}>
         
          
         
          
          
         
        </div>
      </div>

      <div className={styles.blockchainSelection}>
        <h2 className={styles.sectionTitle}>Choose Your Blockchain</h2>
        <p className={styles.sectionDescription}>
          Select a blockchain to create and manage your wallets. You can switch between them anytime.
        </p>
        
        <div className={styles.blockchainCards}>
          <Link href="/wallet?blockchain=ethereum" className={styles.blockchainCard}>
            <div className={styles.blockchainIcon}>⟠</div>
            <h3 className={styles.blockchainName}>Ethereum</h3>
            <p className={styles.blockchainDescription}>
              The world's programmable blockchain with smart contracts and DeFi ecosystem.
            </p>
            <ul className={styles.blockchainFeatures}>
              <li>ERC-20 token support</li>
              <li>Smart contracts</li>
              <li>DeFi applications</li>
              <li>NFT marketplace</li>
            </ul>
          </Link>
          
          <Link href="/wallet?blockchain=solana" className={styles.blockchainCard}>
            <div className={styles.blockchainIcon}>◎</div>
            <h3 className={styles.blockchainName}>Solana</h3>
            <p className={styles.blockchainDescription}>
              High-performance blockchain with fast transactions and low fees.
            </p>
            <ul className={styles.blockchainFeatures}>
              <li>Sub-second finality</li>
              <li>Low transaction fees</li>
              <li>SPL token support</li>
              <li>High throughput</li>
            </ul>
          </Link>
        </div>
      </div>
    </div>
  );
}
