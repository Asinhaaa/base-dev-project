// Updated: 2026-05-18T08:43:32.995544
// Updated: 2026-05-18T08:43:33.018153
// Updated: 2026-05-18
// Modified: 2026-05-18T08:43:41.914058

// Modified: 2026-05-18T08:43:41.905048

// Modified: 2026-05-18T08:43:41.887509

// Modified: 2026-05-18T08:43:41.877979
T08:43:33.194199
// Updated: 2026-05-18T08:43:33.250939
// Updated: 2026-05-18T08:43:33.321543
// Updated: 2026-05-18T08:43:33.376622
// Updated: 2026-05-18T08:43:33.417485
// Updated: 2026-05-18T08:43:33.526579
// Updated: 2026-05-18T08:43:33.556401
// Updated: 2026-05-18T08:43:33.602780
// Updated: 2026-05-18T08:43:33.611908
// Updated: 2026-05-18T08:43:33.621139
// Updated: 2026-05-18T08:43:33.629684
// Updated: 2026-05-18T08:43:33.647546
// Updated: 2026-05-18T08:43:33.708412
// Updated: 2026-05-18T08:43:33.724387
// Updated: 2026-05-18T08:43:33.733453
// Updated: 2026-05-18T08:43:33.787629
// Updated: 2026-05-18T08:43:33.805278
// Updated: 2026-05-18T08:43:33.840101
// Updated: 2026-05-18T08:43:33.875025
// Updated: 2026-05-18T08:43:33.883513
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("BaseToken", function () {
  let baseToken;
  let owner;
  let addr1;
  let addr2;

  const INITIAL_SUPPLY = ethers.parseEther("1000000"); // 1 million tokens
  const MAX_SUPPLY = ethers.parseEther("1000000000"); // 1 billion tokens

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();

    const BaseToken = await ethers.getContractFactory("BaseToken");
    baseToken = await BaseToken.deploy(INITIAL_SUPPLY);
    await baseToken.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await baseToken.owner()).to.equal(owner.address);
    });

    it("Should have correct initial supply", async function () {
      const totalSupply = await baseToken.totalSupply();
      expect(totalSupply).to.equal(INITIAL_SUPPLY);
    });

    it("Should assign initial supply to owner", async function () {
      const ownerBalance = await baseToken.balanceOf(owner.address);
      expect(ownerBalance).to.equal(INITIAL_SUPPLY);
    });

    it("Should have correct token name and symbol", async function () {
      expect(await baseToken.name()).to.equal("BaseToken");
      expect(await baseToken.symbol()).to.equal("BASE");
    });

    it("Should have 18 decimals", async function () {
      expect(await baseToken.decimals()).to.equal(18);
    });
  });

  describe("Minting", function () {
    it("Should allow owner to mint tokens", async function () {
      const mintAmount = ethers.parseEther("100");
      await baseToken.mint(addr1.address, mintAmount);

      const balance = await baseToken.balanceOf(addr1.address);
      expect(balance).to.equal(mintAmount);
    });

    it("Should emit TokensMinted event", async function () {
      const mintAmount = ethers.parseEther("100");
      await expect(baseToken.mint(addr1.address, mintAmount))
        .to.emit(baseToken, "TokensMinted")
        .withArgs(addr1.address, mintAmount);
    });

    it("Should not allow non-owner to mint", async function () {
      const mintAmount = ethers.parseEther("100");
      await expect(
        baseToken.connect(addr1).mint(addr1.address, mintAmount)
      ).to.be.revertedWithCustomError(baseToken, "OwnableUnauthorizedAccount");
    });

    it("Should not exceed max supply", async function () {
      const remainingSupply = MAX_SUPPLY - INITIAL_SUPPLY;
      const excessAmount = remainingSupply + ethers.parseEther("1");

      await expect(
        baseToken.mint(addr1.address, excessAmount)
      ).to.be.revertedWith("Minting would exceed max supply");
    });
  });

  describe("Burning", function () {
    it("Should allow owner to burn tokens", async function () {
      const burnAmount = ethers.parseEther("100");
      const initialBalance = await baseToken.balanceOf(owner.address);

      await baseToken.burn(burnAmount);

      const finalBalance = await baseToken.balanceOf(owner.address);
      expect(finalBalance).to.equal(initialBalance - burnAmount);
    });

    it("Should emit TokensBurned event", async function () {
      const burnAmount = ethers.parseEther("100");
      await expect(baseToken.burn(burnAmount))
        .to.emit(baseToken, "TokensBurned")
        .withArgs(owner.address, burnAmount);
    });

    it("Should allow user to burn their own tokens", async function () {
      const transferAmount = ethers.parseEther("100");
      await baseToken.transfer(addr1.address, transferAmount);

      const burnAmount = ethers.parseEther("50");
      await baseToken.connect(addr1).burn(burnAmount);

      const finalBalance = await baseToken.balanceOf(addr1.address);
      expect(finalBalance).to.equal(transferAmount - burnAmount);
    });
  });

  describe("Transfers", function () {
    it("Should transfer tokens between accounts", async function () {
      const transferAmount = ethers.parseEther("100");
      await baseToken.transfer(addr1.address, transferAmount);

      const balance = await baseToken.balanceOf(addr1.address);
      expect(balance).to.equal(transferAmount);
    });

    it("Should fail if sender has insufficient balance", async function () {
      const transferAmount = ethers.parseEther("1000000000");
      await expect(
        baseToken.connect(addr1).transfer(addr2.address, transferAmount)
      ).to.be.revertedWithCustomError(baseToken, "ERC20InsufficientBalance");
    });

    it("Should update balances after transfer", async function () {
      const transferAmount = ethers.parseEther("100");
      const initialOwnerBalance = await baseToken.balanceOf(owner.address);

      await baseToken.transfer(addr1.address, transferAmount);

      const finalOwnerBalance = await baseToken.balanceOf(owner.address);
      expect(finalOwnerBalance).to.equal(initialOwnerBalance - transferAmount);

      const addr1Balance = await baseToken.balanceOf(addr1.address);
      expect(addr1Balance).to.equal(transferAmount);
    });
  });

  describe("Remaining Mintable", function () {
    it("Should return correct remaining mintable amount", async function () {
      const remaining = await baseToken.remainingMintable();
      expect(remaining).to.equal(MAX_SUPPLY - INITIAL_SUPPLY);
    });

    it("Should decrease after minting", async function () {
      const mintAmount = ethers.parseEther("100");
      const remainingBefore = await baseToken.remainingMintable();

      await baseToken.mint(addr1.address, mintAmount);

      const remainingAfter = await baseToken.remainingMintable();
      expect(remainingAfter).to.equal(remainingBefore - mintAmount);
    });
  });
});
