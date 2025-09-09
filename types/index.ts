export type BlockchainType = 'ethereum' | 'solana';

export interface Wallet {
  id: string;
  blockchain: BlockchainType;
  index: number;
  publicKey: string;
  privateKey: string;
  address: string;
  name: string;
}

export interface WalletState {
  mnemonic: string | null;
  wallets: Wallet[];
  selectedBlockchain: BlockchainType;
}

export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export interface CopyStatus {
  [key: string]: boolean;
}
