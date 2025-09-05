import React, { useState, useEffect } from 'react';
import { PieChart, BarChart3, TrendingUp, Shield } from 'lucide-react';

const Tokenomics: React.FC = () => {
  const [activeTab, setActiveTab] = useState('supply');
  const [animatedValues, setAnimatedValues] = useState({
    collateralization: 0,
    cashEquivalents: 0,
    corporateDebt: 0
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValues({
        collateralization: 105,
        cashEquivalents: 80,
        corporateDebt: 20
      });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Tokenomics & Structure
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Designed for maximum stability, transparency, and trust - not for speculative investment.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('supply')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'supply'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            Supply Mechanism
          </button>
          <button
            onClick={() => setActiveTab('reserves')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'reserves'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            Reserve Assets
          </button>
          <button
            onClick={() => setActiveTab('fees')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'fees'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            Fee Structure
          </button>
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {activeTab === 'supply' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium mb-6">
                  <TrendingUp className="w-4 h-4" />
                  Elastic Supply Model
                </div>
                
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Market-Driven Supply
                </h3>
                
                <p className="text-lg text-gray-600 mb-8">
                  The total supply of üSDT dynamically adjusts based on market demand through 
                  a regulated minting and burning mechanism that ensures price stability.
                </p>

                <div className="space-y-6">
                  <div className="p-6 bg-green-50 border border-green-200 rounded-2xl">
                    <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      Minting Process
                    </h4>
                    <p className="text-green-800">
                      Licensed financial institutions deposit USD or approved collateral to mint new üSDT tokens. 
                      Subject to strict KYC/AML compliance.
                    </p>
                  </div>
                  
                  <div className="p-6 bg-red-50 border border-red-200 rounded-2xl">
                    <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      Burning Mechanism
                    </h4>
                    <p className="text-red-800">
                      Users can redeem üSDT for USD through the treasury smart contract, 
                      which automatically burns tokens and reduces total supply.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white">
                <h4 className="text-2xl font-bold mb-6 text-center">Supply Dynamics</h4>
                
                <div className="space-y-8">
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2 text-cyan-400">
                      {animatedValues.collateralization.toFixed(0)}%
                    </div>
                    <div className="text-gray-300">Minimum Collateralization</div>
                    <div className="w-full bg-white/20 rounded-full h-2 mt-3">
                      <div 
                        className="bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full h-2 transition-all duration-1000"
                        style={{ width: `${Math.min(animatedValues.collateralization, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                      <div className="text-2xl font-bold text-cyan-400 mb-1">1:1</div>
                      <div className="text-sm text-gray-300">USD Peg Ratio</div>
                    </div>
                    <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                      <div className="text-2xl font-bold text-cyan-400 mb-1">∞</div>
                      <div className="text-sm text-gray-300">Max Supply</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reserves' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-8 text-white">
                <h4 className="text-2xl font-bold mb-8 text-center">Reserve Breakdown</h4>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-semibold">Cash & Cash Equivalents</span>
                      <span className="text-cyan-200">{animatedValues.cashEquivalents}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-4">
                      <div 
                        className="bg-white rounded-full h-4 transition-all duration-1000"
                        style={{ width: `${animatedValues.cashEquivalents}%` }}
                      ></div>
                    </div>
                    <div className="text-sm text-cyan-200 mt-2">
                      U.S. Treasury Bills, bank deposits, money market funds
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-semibold">Short-Term Corporate Debt</span>
                      <span className="text-cyan-200">{animatedValues.corporateDebt}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-4">
                      <div 
                        className="bg-white/80 rounded-full h-4 transition-all duration-1000"
                        style={{ width: `${animatedValues.corporateDebt}%` }}
                      ></div>
                    </div>
                    <div className="text-sm text-cyan-200 mt-2">
                      Investment-grade bonds from A-rated issuers
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-white/10 rounded-2xl backdrop-blur-sm text-center">
                  <div className="text-sm text-cyan-200 mb-1">Total Reserve Value</div>
                  <div className="text-3xl font-bold">{'>'}${(animatedValues.collateralization * 10).toFixed(0)}M+</div>
                  <div className="text-sm text-cyan-200 mt-1">Over-collateralized at all times</div>
                </div>
              </div>

              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium mb-6">
                  <Shield className="w-4 h-4" />
                  Transparent & Audited
                </div>
                
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Rock-Solid Backing
                </h3>
                
                <p className="text-lg text-gray-600 mb-8">
                  Our diversified reserve strategy prioritizes capital preservation and liquidity 
                  while generating minimal yield to support operational costs.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-cyan-500 mt-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Monthly Attestations</h4>
                      <p className="text-gray-600">Independent verification by top-tier accounting firms</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-cyan-500 mt-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Regulated Custody</h4>
                      <p className="text-gray-600">Assets held with reputable, regulated custodians</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-cyan-500 mt-3"></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Annual Audits</h4>
                      <p className="text-gray-600">Comprehensive third-party audits ensure transparency</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fees' && (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Minimal Fee Structure
                </h3>
                <p className="text-lg text-gray-600">
                  Fees are designed to cover operational costs, not as a primary revenue driver.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-center mb-4">
                    <PieChart className="w-12 h-12 text-cyan-500 mx-auto mb-3" />
                    <h4 className="text-xl font-bold text-gray-900">Minting Fee</h4>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-600 mb-2">0.1%</div>
                    <p className="text-gray-600 text-sm">
                      Applied to institutional minters to cover transaction and compliance costs
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-center mb-4">
                    <BarChart3 className="w-12 h-12 text-cyan-500 mx-auto mb-3" />
                    <h4 className="text-xl font-bold text-gray-900">Redemption Fee</h4>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-600 mb-2">0.1%</div>
                    <p className="text-gray-600 text-sm">
                      Small fee for USD redemption to cover administrative expenses
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <div className="text-center mb-4">
                    <TrendingUp className="w-12 h-12 text-cyan-500 mx-auto mb-3" />
                    <h4 className="text-xl font-bold text-gray-900">Transfer Fee</h4>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">0%</div>
                    <p className="text-gray-600 text-sm">
                      No inherent transfer fees - only standard blockchain gas fees
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl text-white text-center">
                <h4 className="text-2xl font-bold mb-4">Revenue Model</h4>
                <p className="text-gray-300 max-w-2xl mx-auto">
                  The minimal yield generated from reserve assets funds ongoing development, 
                  security audits, legal compliance, and operational expenses - ensuring sustainable operations.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;