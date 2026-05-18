// Updated: 2026-05-18T08:43:33.005446
// Updated: 2026-05-18T08:43:33.065331
// Updated: 2026-05-18T08:43:33.082537
// Updated: 2026-05-18T08:43:33.109039
// Updated: 2026-05-18T08:43:33.137500
// Updated: 2026-05-18T08:43:33.156209
// Updated: 2026-05-18T08:43:33.166205
// Updated: 2026-05-18T08:43:33.204144
// Updated: 2026-05-18T08:43:33.294489
// Updated: 2026-05-18T08:43:33.303244
// Updated: 2026-05-18T08:43:33.340732
// Updated: 2026-05-18T08:43:33.437425
// Updated: 2026-05-18T08:43:33.495783
// Updated: 2026-05-18T08:43:33.566589
// Updated: 2026-05-18T08:43:33.638902
// Updated: 2026-05-18T08:43:33.671186
// Updated: 2026-05-18T08:43:33.680133
// Updated: 2026-05-18T08:43:33.698621
// Updated: 2026-05-18T08:43:33.742330
// Updated: 2026-05-18T08:43:33.779359
// Updated: 2026-05-18T08:43:33.866002
const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Deploying BaseToken to Base network...");

  const [deployer] = await hre.ethers.getSigners();
  console.log("📝 Deploying with account:", deployer.address);

  // Get account balance
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("💰 Account balance:", hre.ethers.formatEther(balance), "ETH");

  // Deploy BaseToken
  const initialSupply = hre.ethers.parseEther("1000000"); // 1 million tokens
  console.log("📦 Initial supply:", hre.ethers.formatEther(initialSupply), "BASE");

  const BaseToken = await hre.ethers.getContractFactory("BaseToken");
  const baseToken = await BaseToken.deploy(initialSupply);

  await baseToken.waitForDeployment();
  const tokenAddress = await baseToken.getAddress();

  console.log("✅ BaseToken deployed to:", tokenAddress);

  // Save deployment info
  const deploymentInfo = {
    network: hre.network.name,
    chainId: (await hre.ethers.provider.getNetwork()).chainId,
    contractAddress: tokenAddress,
    deployerAddress: deployer.address,
    initialSupply: hre.ethers.formatEther(initialSupply),
    timestamp: new Date().toISOString(),
    txHash: baseToken.deploymentTransaction().hash,
  };

  const deploymentPath = path.join(__dirname, "../deployments.json");
  let deployments = [];

  if (fs.existsSync(deploymentPath)) {
    deployments = JSON.parse(fs.readFileSync(deploymentPath, "utf8"));
  }

  deployments.push(deploymentInfo);
  fs.writeFileSync(deploymentPath, JSON.stringify(deployments, null, 2));

  console.log("📄 Deployment info saved to deployments.json");

  // Verify token details
  const name = await baseToken.name();
  const symbol = await baseToken.symbol();
  const decimals = await baseToken.decimals();
  const totalSupply = await baseToken.totalSupply();

  console.log("\n📊 Token Details:");
  console.log("  Name:", name);
  console.log("  Symbol:", symbol);
  console.log("  Decimals:", decimals);
  console.log("  Total Supply:", hre.ethers.formatEther(totalSupply), "BASE");

  // Update .env with contract address
  const envPath = path.join(__dirname, "../.env");
  if (!fs.existsSync(envPath)) {
    const exampleEnvPath = path.join(__dirname, "../.env.example");
    if (fs.existsSync(exampleEnvPath)) {
      fs.copyFileSync(exampleEnvPath, envPath);
    }
  }

  let envContent = fs.readFileSync(envPath, "utf8");
  envContent = envContent.replace(
    /VITE_CONTRACT_ADDRESS=.*/,
    `VITE_CONTRACT_ADDRESS=${tokenAddress}`
  );
  fs.writeFileSync(envPath, envContent);

  console.log("\n✨ Deployment complete!");
  console.log("🔗 Contract Address:", tokenAddress);
  console.log("📝 Update your .env file with the contract address");

  return tokenAddress;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
