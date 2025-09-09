import { Mnemonic, HDNodeWallet } from 'ethers';
import * as bip39 from 'bip39';
import { Keypair } from '@solana/web3.js';
import { derivePath } from 'ed25519-hd-key';
import bs58 from 'bs58';
import type { BlockchainType, Wallet } from '@/types';

// 1. Use bip39 for mnemonic generation/validation
export const generateNewMnemonic = (): string => {
  return bip39.generateMnemonic();
};

export const isValidMnemonic = (mnemonic: string): boolean => {
  return bip39.validateMnemonic(mnemonic);
};

// 2. Correct ethers v6 usage: derive wallet directly from mnemonic and path
export function generateEthereumWallet(mnemonic: string, index: number): Omit<Wallet, 'id' | 'name'> {
  if (!bip39.validateMnemonic(mnemonic)) {
    throw new Error('Invalid mnemonic');
  }
  const path = `m/44'/60'/0'/0/${index}`;
  const wallet = HDNodeWallet.fromMnemonic(
    Mnemonic.fromPhrase(mnemonic),
    path
  );
  return {
    blockchain: 'ethereum',
    index,
    publicKey: wallet.publicKey,
    privateKey: wallet.privateKey,
    address: wallet.address,
  };
}

// 3. Use bip39.mnemonicToSeedSync for Solana
export const generateSolanaWallet = (mnemonic: string, index: number): Omit<Wallet, 'id' | 'name'> => {
  const seed = bip39.mnemonicToSeedSync(mnemonic);
  const derivedSeed = derivePath(`m/44'/501'/${index}'/0'`, seed.toString('hex')).key;
  const keypair = Keypair.fromSeed(derivedSeed);

  return {
    blockchain: 'solana',
    index,
    publicKey: keypair.publicKey.toBase58(),
    privateKey: bs58.encode(keypair.secretKey),
    address: keypair.publicKey.toBase58(),
  };
};

export const generateWallet = (
  mnemonic: string, 
  blockchain: BlockchainType, 
  index: number
): Omit<Wallet, 'id' | 'name'> => {
  switch (blockchain) {
    case 'ethereum':
      return generateEthereumWallet(mnemonic, index);
    case 'solana':
      return generateSolanaWallet(mnemonic, index);
    default:
      throw new Error(`Unsupported blockchain: ${blockchain}`);
  }
};
