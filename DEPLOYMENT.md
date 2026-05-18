# Deployment Guide

This guide walks you through deploying BaseToken to the Base blockchain.

## Prerequisites

1. **Node.js and pnpm** installed
2. **Private Key** with ETH balance on Base network
3. **Basescan API Key** for contract verification (optional)

## Environment Setup

1. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` with your configuration:
   ```env
   # Your private key (NEVER share this!)
   PRIVATE_KEY=your_private_key_here

   # Basescan API key for verification
   BASESCAN_API_KEY=your_basescan_api_key_here

   # RPC URLs (optional, defaults are provided)
   BASE_RPC_URL=https://mainnet.base.org
   BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
   ```

## Getting Test ETH

For Base Sepolia testnet, get free ETH from:
- [Base Faucet](https://www.base.org/docs/tools/network-faucets)
- [Alchemy Faucet](https://www.alchemy.com/faucets)

## Deployment Steps

### 1. Compile Smart Contracts

```bash
pnpm compile
```

This will compile all Solidity files in the `contracts/` directory.

### 2. Run Tests (Recommended)

```bash
pnpm test
```

Ensure all tests pass before deploying.

### 3. Deploy to Base Sepolia Testnet

```bash
pnpm deploy:testnet
```

This will:
- Deploy BaseToken contract
- Display contract address
- Save deployment info to `deployments.json`
- Update `.env` with contract address

**Example output:**
```
🚀 Deploying BaseToken to Base network...
📝 Deploying with account: 0x1234...
💰 Account balance: 0.5 ETH
📦 Initial supply: 1000000.0 BASE
✅ BaseToken deployed to: 0xABCD...
📊 Token Details:
  Name: BaseToken
  Symbol: BASE
  Decimals: 18
  Total Supply: 1000000.0 BASE
```

### 4. Verify on Basescan (Optional)

After deployment, verify your contract on Basescan:

```bash
pnpm hardhat verify --network baseSepolia DEPLOYED_CONTRACT_ADDRESS "CONSTRUCTOR_ARGS"
```

Example:
```bash
pnpm hardhat verify --network baseSepolia 0xABCD... "1000000000000000000000000"
```

### 5. Deploy to Base Mainnet

Once tested on testnet, deploy to mainnet:

```bash
pnpm deploy:mainnet
```

**⚠️ WARNING**: This will use real ETH. Ensure you have sufficient balance.

## Deployment Checklist

- [ ] Private key added to `.env`
- [ ] Account has sufficient ETH balance
- [ ] All tests pass (`pnpm test`)
- [ ] Contract compiles without errors (`pnpm compile`)
- [ ] Deployment script runs successfully
- [ ] Contract address saved to `.env`
- [ ] Contract verified on Basescan (optional)
- [ ] Frontend updated with contract address

## Verifying Deployment

After deployment, verify your contract:

1. **Check on Basescan**:
   - Testnet: https://sepolia.basescan.org/address/YOUR_CONTRACT_ADDRESS
   - Mainnet: https://basescan.org/address/YOUR_CONTRACT_ADDRESS

2. **Check contract state**:
   ```bash
   pnpm hardhat run scripts/verify-deployment.js --network baseSepolia
   ```

3. **Test interactions**:
   - Use the frontend dashboard
   - Use Basescan's contract interface
   - Use Hardhat console

## Troubleshooting

### "Insufficient funds" Error
- Ensure your account has ETH balance
- For testnet, use the faucet to get free ETH

### "Invalid private key" Error
- Check that PRIVATE_KEY in `.env` is correct
- Remove "0x" prefix if present (it's added automatically)

### "Contract already exists" Error
- Each deployment creates a new contract
- This is expected behavior

### "Verification failed" Error
- Ensure contract source matches deployed bytecode
- Check Basescan API key is valid
- Wait a few blocks before verifying

## Deployment History

All deployments are recorded in `deployments.json`:

```json
[
  {
    "network": "baseSepolia",
    "chainId": 84532,
    "contractAddress": "0xABCD...",
    "deployerAddress": "0x1234...",
    "initialSupply": "1000000.0",
    "timestamp": "2024-01-15T10:30:00Z",
    "txHash": "0x..."
  }
]
```

## Next Steps

1. **Update Frontend**: Add contract address to frontend configuration
2. **Test Interactions**: Use the dashboard to test token functions
3. **Monitor**: Check contract activity on Basescan
4. **Iterate**: Deploy updates as needed

## Security Notes

- **Never commit `.env`** - it contains your private key
- **Use hardware wallet** for mainnet deployments
- **Test on testnet first** before mainnet
- **Verify contract** on Basescan for transparency
- **Keep private key secure** - treat it like a password

## Support

For issues:
1. Check [Base Documentation](https://docs.base.org)
2. Review [Hardhat Docs](https://hardhat.org/docs)
3. Check contract on Basescan
4. Open an issue on GitHub
