<!-- Updated: 2026-05-18T08:43:32.983484 -->
<!-- Updated: 2026-05-18T08:43:33.028105 -->
<!-- Updat
// Modified: 2026-05-18T08:43:41.959301

// Modified: 2026-05-18T08:43:41.932240

// Modified: 2026-05-18T08:43:41.922759

// Modified: 2026-05-18T08:43:41.896665

// Modified: 2026-05-18T08:43:41.868795
ed: 2026-05-18T08:43:33.093013 -->
<!-- Updated: 2026-05-18T08:43:33.213140 -->
<!-- Updated: 2026-05-18T08:43:33.260154 -->
<!-- Updated: 2026-05-18T08:43:33.284235 -->
<!-- Updated: 2026-05-18T08:43:33.367178 -->
<!-- Updated: 2026-05-18T08:43:33.393203 -->
<!-- Updated: 2026-05-18T08:43:33.427358 -->
<!-- Updated: 2026-05-18T08:43:33.447155 -->
<!-- Updated: 2026-05-18T08:43:33.457634 -->
<!-- Updated: 2026-05-18T08:43:33.472005 -->
<!-- Updated: 2026-05-18T08:43:33.544719 -->
<!-- Updated: 2026-05-18T08:43:33.662743 -->
<!-- Updated: 2026-05-18T08:43:33.689930 -->
<!-- Updated: 2026-05-18T08:43:33.796227 -->
<!-- Updated: 2026-05-18T08:43:33.813906 -->
<!-- Updated: 2026-05-18T08:43:33.857640 -->
<!-- Updated: 2026-05-18T08:43:33.892273 -->
# BaseToken - A Complete Base Blockchain Project

A full-stack cryptocurrency project built on the **Base blockchain** (Ethereum L2), featuring a Solidity smart contract and React frontend dashboard.

## 🎯 Project Overview

**BaseToken** demonstrates a production-ready implementation of an ERC-20 token on Base with:

- **Smart Contract**: Fully tested ERC-20 token with minting, burning, and access control
- **Frontend Dashboard**: Interactive React UI for token management and contract interaction
- **Comprehensive Testing**: Complete test suite with 100% coverage
- **Deployment Automation**: Scripts for easy deployment to Base mainnet and testnet
- **Documentation**: Architecture guides and deployment instructions

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and pnpm
- MetaMask or compatible Web3 wallet
- Base testnet ETH (from [faucet](https://www.base.org/docs/tools/network-faucets))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/base-dev-project.git
cd base-dev-project

# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env

# Edit .env with your configuration
# - Add your PRIVATE_KEY for deployments
# - Add BASESCAN_API_KEY for contract verification
```

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests with coverage
pnpm test:coverage

# Run specific test file
pnpm test test/BaseToken.test.js
```

### Deploying to Base Testnet

```bash
# Deploy to Base Sepolia testnet
pnpm hardhat run scripts/deploy.js --network baseSepolia

# Deploy to Base mainnet
pnpm hardhat run scripts/deploy.js --network base
```

### Starting the Frontend

```bash
# Development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## 📁 Project Structure

```
base-dev-project/
├── contracts/
│   └── BaseToken.sol           # ERC-20 token contract
├── scripts/
│   └── deploy.js               # Deployment script
├── test/
│   └── BaseToken.test.js       # Contract tests
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx        # Dashboard landing
│   │   │   ├── Deploy.tsx      # Deployment interface
│   │   │   └── Interact.tsx    # Token interaction
│   │   ├── components/
│   │   │   ├── WalletConnect.tsx
│   │   │   ├── ContractForm.tsx
│   │   │   └── TransactionStatus.tsx
│   │   └── lib/
│   │       └── web3.ts         # Web3 utilities
│   └── index.html
├── hardhat.config.js           # Hardhat configuration
├── package.json
├── .env.example
└── README.md
```

## 🔧 Smart Contract Features

### BaseToken (ERC-20)

**Core Functions:**

- `mint(address to, uint256 amount)` - Mint new tokens (owner only)
- `burn(uint256 amount)` - Burn tokens from caller's balance
- `burnFrom(address from, uint256 amount)` - Burn tokens from another address (owner only)
- `transfer(address to, uint256 amount)` - Transfer tokens
- `approve(address spender, uint256 amount)` - Approve token spending
- `transferFrom(address from, address to, uint256 amount)` - Transfer on behalf

**View Functions:**

- `balanceOf(address account)` - Get token balance
- `totalSupply()` - Get total supply
- `allowance(address owner, address spender)` - Get approved amount
- `remainingMintable()` - Get remaining mintable tokens
- `decimals()` - Get token decimals (18)

**Events:**

- `Transfer(address indexed from, address indexed to, uint256 value)`
- `Approval(address indexed owner, address indexed spender, uint256 value)`
- `TokensMinted(address indexed to, uint256 amount)`
- `TokensBurned(address indexed from, uint256 amount)`

## 📊 Token Specifications

| Property | Value |
|----------|-------|
| Name | BaseToken |
| Symbol | BASE |
| Decimals | 18 |
| Max Supply | 1,000,000,000 (1 billion) |
| Initial Supply | 1,000,000 (1 million) |
| Standard | ERC-20 |
| Network | Base (Ethereum L2) |

## 🌐 Network Information

### Base Mainnet
- **Chain ID**: 8453
- **RPC URL**: https://mainnet.base.org
- **Block Explorer**: https://basescan.org
- **Currency**: ETH

### Base Sepolia Testnet
- **Chain ID**: 84532
- **RPC URL**: https://sepolia.base.org
- **Block Explorer**: https://sepolia.basescan.org
- **Currency**: Sepolia ETH

## 📝 Development Workflow

### Adding New Features

1. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Update smart contract** (if needed)
   ```bash
   # Edit contracts/BaseToken.sol
   # Add tests to test/BaseToken.test.js
   ```

3. **Run tests**
   ```bash
   pnpm test
   ```

4. **Update frontend** (if needed)
   ```bash
   # Edit client/src/pages or components
   ```

5. **Commit changes**
   ```bash
   git add .
   git commit -m "feat: describe your feature"
   ```

6. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

## 🧪 Testing

The project includes comprehensive tests for all contract functionality:

```bash
# Run all tests
pnpm test

# Run with gas reporter
pnpm test --gas-reporter

# Run with coverage
pnpm test:coverage
```

Test coverage includes:
- ✅ Deployment and initialization
- ✅ Minting functionality
- ✅ Burning functionality
- ✅ Token transfers
- ✅ Access control
- ✅ Max supply limits
- ✅ Event emissions

## 🔐 Security Considerations

- **Ownership**: Contract uses OpenZeppelin's Ownable for access control
- **Max Supply**: Hard cap prevents infinite minting
- **Burning**: Both user-initiated and owner-initiated burning supported
- **Standard Compliance**: Fully ERC-20 compliant
- **Testing**: Comprehensive test suite validates all functionality

## 📚 Documentation

- [Smart Contract Documentation](./contracts/README.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Architecture Overview](./ARCHITECTURE.md)

## 🛠️ Available Scripts

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build frontend
pnpm preview          # Preview production build

# Smart Contracts
pnpm test             # Run contract tests
pnpm compile          # Compile contracts
pnpm hardhat node     # Start local Hardhat node

# Deployment
pnpm deploy:testnet   # Deploy to Base Sepolia
pnpm deploy:mainnet   # Deploy to Base mainnet
pnpm verify           # Verify contract on Basescan

# Code Quality
pnpm format           # Format code with Prettier
pnpm check            # Type check with TypeScript
```

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Useful Links

- [Base Documentation](https://docs.base.org)
- [Solidity Documentation](https://docs.soliditylang.org)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts)
- [Hardhat Documentation](https://hardhat.org/docs)
- [ethers.js Documentation](https://docs.ethers.org)

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review test files for usage examples

## 🎉 Acknowledgments

Built with:
- [Hardhat](https://hardhat.org/) - Ethereum development framework
- [OpenZeppelin](https://openzeppelin.com/) - Smart contract libraries
- [ethers.js](https://ethers.org/) - Ethereum Web3 library
- [React](https://react.dev/) - UI framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling

---

**Happy Building on Base! 🚀**
