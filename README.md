# NovaWallet v1.3 🚀

A secure, client-side multi-chain web wallet built with Next.js 14, TypeScript, and CSS Modules. NovaWallet supports both Ethereum and Solana blockchains, ensuring your private keys never leave your device.

## 🌟 Features

- **🔐 Client-Side Security**: All cryptographic operations happen in your browser
- **🌐 Multi-Chain Support**: Ethereum and Solana blockchains
- **⚡ Lightning Fast**: Instant wallet generation with modern web technologies
- **🎨 Beautiful UI**: Clean interface with dark/light mode toggle
- **📱 Responsive Design**: Works perfectly on desktop and mobile
- **💾 Local Storage**: Secure wallet persistence in browser localStorage
- **📋 Copy Functions**: Easy copy-to-clipboard for all addresses and keys
- **👁️ Privacy Controls**: Toggle private key visibility with eye icon

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: CSS Modules with CSS Variables
- **Blockchain**: 
  - Ethereum: `ethers.js` v6
  - Solana: `@solana/web3.js` v1.87+
- **Crypto**: `bip39` for mnemonic generation
- **HD Derivation**: `ed25519-hd-key` for Solana wallets

## 📁 Project Structure

```
nova-wallet/
├── app/                    # Next.js 14 app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Landing page
│   └── wallet/            # Wallet management page
├── components/            # Reusable UI components
│   ├── Button/           # Button component with variants
│   ├── Card/             # Card container component
│   ├── Layout/           # Main layout component
│   ├── MnemonicDisplay/  # Seed phrase display grid
│   ├── ThemeToggle/      # Dark/light mode toggle
│   └── WalletList/       # Wallet list with key management
├── contexts/             # React contexts
│   └── ThemeContext.tsx  # Theme management
├── hooks/                # Custom React hooks
│   ├── useCopy.ts        # Copy-to-clipboard functionality
│   └── useWallet.ts      # Wallet state management
├── lib/                  # Utility libraries
│   ├── crypto.ts         # Cryptographic functions
│   ├── storage.ts        # localStorage management
│   └── utils.ts          # General utilities
├── styles/               # Global styles
│   └── globals.css       # CSS variables and global styles
└── types/                # TypeScript type definitions
    └── index.ts          # Shared interfaces and types
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone or create the project**:
   ```bash
   mkdir nova-wallet && cd nova-wallet
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## 🎯 Usage

### Creating Your First Wallet

1. **Choose Blockchain**: Select Ethereum or Solana from the landing page
2. **Generate Seed Phrase**: Click "Generate Seed Phrase" to create a 12-word mnemonic
3. **Save Your Phrase**: Write down or copy the seed phrase securely
4. **Add Wallets**: Click "Add Wallet" to generate wallet accounts
5. **Manage Keys**: Toggle private key visibility and copy addresses

### Security Features

- **HD Derivation**: Each wallet uses hierarchical deterministic derivation
- **Client-Side Only**: No servers, no APIs, no data collection
- **Local Storage**: Wallets encrypted with base64 encoding
- **Recovery**: Import wallets using your saved seed phrase

## 🔐 Security Considerations

⚠️ **Important Security Notes**:

- Your seed phrase is the master key to all wallets
- NovaWallet does NOT store your keys on any server
- Always backup your seed phrase in a secure location
- Never share your private keys or seed phrase
- Use on trusted devices only

## 🌐 Blockchain Support

### Ethereum
- HD Path: `m/44'/60'/0'/0/{index}`
- Address format: 0x... (40 hex characters)
- Private key format: 0x... (64 hex characters)

### Solana
- HD Path: `m/44'/501'/{index}'/0'`
- Address format: Base58 encoded (32-44 characters)
- Private key format: Base58 encoded

## 🎨 Theming

NovaWallet supports both light and dark themes with automatic system preference detection:

- **CSS Variables**: All colors defined as CSS custom properties
- **Smooth Transitions**: Theme changes animate smoothly
- **Persistence**: Theme choice saved to localStorage
- **System Sync**: Respects user's OS theme preference

## 📱 Responsive Design

- **Mobile First**: Optimized for touch interfaces
- **Breakpoints**: Responsive grid layouts
- **Touch Friendly**: Large click targets and spacing
- **Accessible**: Full keyboard navigation support

## 🔮 Future Enhancements

- [ ] QR code generation for addresses
- [ ] Multiple blockchain support (Polygon, BSC, etc.)
- [ ] Transaction signing capabilities
- [ ] Hardware wallet integration
- [ ] Advanced security features (password protection)
- [ ] Wallet import/export functionality

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, please create an issue in the repository or contact the development team.

---

**⚡ NovaWallet v1.3** - Your keys, your crypto, your control.
