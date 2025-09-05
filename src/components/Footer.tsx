import React from 'react';
import { Github, Twitter, Linkedin, Mail, FileText, Shield, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                SDT TETHER
              </h3>
              <div className="text-cyan-300 font-medium mb-4">üSDT</div>
              <p className="text-gray-400 max-w-md leading-relaxed">
                The future of digital currency. A fully collateralized, regulatory-compliant stablecoin 
                bridging traditional finance and DeFi with transparent, auditable reserves.
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span>100% Collateralized & Audited</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Globe className="w-4 h-4 text-cyan-400" />
                <span>Multi-Chain Compatibility</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Regulatory Compliant</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#whitepaper" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Whitepaper
                </a>
              </li>
              <li>
                <a href="#tokenomics" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Tokenomics
                </a>
              </li>
              <li>
                <a href="#roadmap" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Roadmap
                </a>
              </li>
              <li>
                <a href="#reserves" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Reserve Attestations
                </a>
              </li>
              <li>
                <a href="#audit" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Security Audits
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a href="#privacy" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#compliance" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Compliance
                </a>
              </li>
              <li>
                <a href="#support" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-6">
              <a 
                href="#twitter" 
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/20 transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#github" 
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/20 transition-all duration-300"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="#linkedin" 
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/20 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#email" 
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/20 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <div className="text-center md:text-right">
              <div className="text-sm text-gray-500 mb-1">
                Join our community for updates
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-3 py-2 bg-white/10 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <div>
              © 2024 SDT TETHER Foundation. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                System Status: Operational
              </span>
              <span>Version 1.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-900/20 border-t border-yellow-800/30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p className="text-xs text-yellow-200 text-center">
            <strong>Disclaimer:</strong> This is a theoretical project for educational purposes. 
            üSDT is not currently available for purchase or use. This website is for informational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;