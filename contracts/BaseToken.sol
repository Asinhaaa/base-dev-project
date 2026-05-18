// SPDX-License-Identifier: MIT
// Updated: 2026-05-18T08:43:33.045130
// Updated: 2026-05-18T08:43:33.055755
// Updated: 2026-05-18T08:43:33.118853
// Updated: 2026-05-18T08:43:33.127826
// Updated: 2026-05-18T08:43:33.146346
// Updated: 2026-05-18T08:43:33.175612
// Updated: 2026-05-18T08:43:33.185198
// Updated: 2026-05-18T08:43:33.269394
// Updated: 2026-05-18T08:43:33.312000
// Updated: 2026-05-18T08:43:33.331810
// Updated: 2026-05-18T08:43:33.350568
// Updated: 2026-05-18T08:43:33.409244
// Updated: 2026-05-18T08:43:33.481188
// Updated: 2026-05-18T08:43:33.517684
// Updated: 2026-05-18T08:43:33.535100
// Updated: 2026-05-18T08:43:33.576233
// Updated: 2026-05-18T08:43:33.585438
// Updated: 2026-05-18T08:43:33.594153
// Updated: 2026-05-18T08:43:33.764438
// Updated: 2026-05-18T08:43:33.823025
// Updated: 2026-05-18T08:43:33.831765
// Updated: 2026-05-18T08:43:33.848933
// Updated: 2026-05-18T08:43:33.901585
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title BaseToken
 * @dev A simple ERC-20 token deployed on the Base blockchain.
 * Features: Minting, burning, and standard ERC-20 functionality.
 */
contract BaseToken is ERC20, ERC20Burnable, Ownable {
    // Events
    event TokensMinted(address indexed to, uint256 amount);
    event TokensBurned(address indexed from, uint256 amount);

    // Constants
    uint256 public constant MAX_SUPPLY = 1_000_000_000 * 10 ** 18; // 1 billion tokens

    /**
     * @dev Initialize the BaseToken contract
     * @param initialSupply Initial token supply (in wei)
     */
    constructor(uint256 initialSupply) ERC20("BaseToken", "BASE") {
        require(initialSupply <= MAX_SUPPLY, "Initial supply exceeds max supply");
        _mint(msg.sender, initialSupply);
    }

    /**
     * @dev Mint new tokens (only owner)
     * @param to Address to receive the minted tokens
     * @param amount Amount of tokens to mint
     */
    function mint(address to, uint256 amount) public onlyOwner {
        require(totalSupply() + amount <= MAX_SUPPLY, "Minting would exceed max supply");
        _mint(to, amount);
        emit TokensMinted(to, amount);
    }

    /**
     * @dev Burn tokens from the caller's balance
     * @param amount Amount of tokens to burn
     */
    function burn(uint256 amount) public override {
        super.burn(amount);
        emit TokensBurned(msg.sender, amount);
    }

    /**
     * @dev Burn tokens from a specific address (only owner)
     * @param from Address to burn tokens from
     * @param amount Amount of tokens to burn
     */
    function burnFrom(address from, uint256 amount) public override onlyOwner {
        super.burnFrom(from, amount);
        emit TokensBurned(from, amount);
    }

    /**
     * @dev Get the remaining mintable tokens
     * @return Amount of tokens that can still be minted
     */
    function remainingMintable() public view returns (uint256) {
        return MAX_SUPPLY - totalSupply();
    }

    /**
     * @dev Decimals for the token
     * @return Number of decimals (18)
     */
    function decimals() public pure override returns (uint8) {
        return 18;
    }
}
