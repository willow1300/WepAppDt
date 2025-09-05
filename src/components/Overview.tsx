import React from 'react';
import { DollarSign, Globe, Lock, TrendingUp } from 'lucide-react';

const Overview: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            The Stable Digital Dollar
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            üSDT represents the next evolution in stablecoins, combining the stability of traditional finance 
            with the innovation of decentralized systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium mb-6">
              <DollarSign className="w-4 h-4" />
              1 üSDT = 1 USD
            </div>
            
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Rock-Solid Stability
            </h3>
            
            <p className="text-lg text-gray-600 mb-8">
              Each üSDT token maintains a strict 1:1 peg with the US Dollar, backed by a diversified 
              reserve of high-quality assets including US Treasury Bills and investment-grade corporate debt.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-cyan-500 mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Transparent Reserves</h4>
                  <p className="text-gray-600">Monthly attestations by top-tier accounting firms verify our 1:1 backing</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-cyan-500 mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Regulated Compliance</h4>
                  <p className="text-gray-600">Built with regulatory compliance at its core for institutional adoption</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-cyan-500 mt-3"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Elastic Supply</h4>
                  <p className="text-gray-600">Supply adjusts based on market demand through regulated minting and burning</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl p-8 text-white">
              <h4 className="text-2xl font-bold mb-6">Reserve Composition</h4>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Cash & Cash Equivalents</span>
                    <span className="text-cyan-200">80%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-3">
                    <div className="bg-white rounded-full h-3 w-[80%]"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Short-Term Corporate Debt</span>
                    <span className="text-cyan-200">20%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-3">
                    <div className="bg-white/80 rounded-full h-3 w-[20%]"></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                <div className="text-sm text-cyan-200 mb-1">Total Collateralization</div>
                <div className="text-3xl font-bold">{'>'} 100%</div>
                <div className="text-sm text-cyan-200 mt-1">Always over-collateralized</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center group">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Global Payments</h4>
            <p className="text-gray-600">Fast, low-cost cross-border transactions</p>
          </div>

          <div className="text-center group">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">DeFi Integration</h4>
            <p className="text-gray-600">Native support for lending and borrowing protocols</p>
          </div>

          <div className="text-center group">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Smart Contracts</h4>
            <p className="text-gray-600">Programmable money for automated settlements</p>
          </div>

          <div className="text-center group">
            <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Store of Value</h4>
            <p className="text-gray-600">Hedge against crypto market volatility</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Overview;