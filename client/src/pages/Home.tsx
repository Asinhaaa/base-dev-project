import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Zap, Shield, Code } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Coins className="w-8 h-8 text-blue-500" />
            <h1 className="text-2xl font-bold text-white">BaseToken</h1>
          </div>
          <div className="flex gap-4">
            <a href="#features" className="text-slate-300 hover:text-white transition">Features</a>
            <a href="#about" className="text-slate-300 hover:text-white transition">About</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">
            BaseToken: ERC-20 on Base Blockchain
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            A complete smart contract and React frontend for managing tokens on the Base network
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              View on GitHub
            </Button>
            <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800">
              Read Docs
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-white mb-12 text-center">Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <Coins className="w-8 h-8 text-blue-500 mb-2" />
              <CardTitle className="text-white">ERC-20 Token</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300">
              Full ERC-20 standard implementation with minting, burning, and transfers
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <Shield className="w-8 h-8 text-green-500 mb-2" />
              <CardTitle className="text-white">Secure</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300">
              Access control and OpenZeppelin security best practices
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <Zap className="w-8 h-8 text-yellow-500 mb-2" />
              <CardTitle className="text-white">Optimized</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300">
              Gas-optimized smart contract for efficient transactions
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <Code className="w-8 h-8 text-purple-500 mb-2" />
              <CardTitle className="text-white">React Frontend</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300">
              Modern React dashboard for token management and interaction
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-16">
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-white mb-4">About BaseToken</h3>
          <p className="text-slate-300 mb-4">
            BaseToken is a production-ready ERC-20 token implementation on the Base blockchain (Ethereum L2).
            It includes a complete smart contract with comprehensive testing, a React frontend dashboard,
            and deployment automation scripts.
          </p>
          <p className="text-slate-300 mb-4">
            The project demonstrates best practices for blockchain development including:
          </p>
          <ul className="text-slate-300 space-y-2 ml-4">
            <li>✓ Full ERC-20 token standard compliance</li>
            <li>✓ Access control and ownership management</li>
            <li>✓ Comprehensive test coverage</li>
            <li>✓ Gas optimization techniques</li>
            <li>✓ Hardhat deployment automation</li>
            <li>✓ React-based frontend dashboard</li>
          </ul>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="text-4xl font-bold text-blue-500 mb-2">1B</div>
            <div className="text-slate-300">Max Supply Tokens</div>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="text-4xl font-bold text-green-500 mb-2">18</div>
            <div className="text-slate-300">Token Decimals</div>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="text-4xl font-bold text-purple-500 mb-2">100%</div>
            <div className="text-slate-300">Test Coverage</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-slate-400">
          <p>BaseToken © 2026 - Built on Base Blockchain</p>
          <p className="text-sm mt-2">A production-ready ERC-20 token implementation</p>
        </div>
      </footer>
    </div>
  );
}
