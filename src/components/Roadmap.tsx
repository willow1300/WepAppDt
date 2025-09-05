import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { CheckCircle, Circle, ArrowRight, Calendar, Target, Zap, Globe } from 'lucide-react';

interface RoadmapPhase {
  id: number;
  phase: string;
  title: string;
  timeline: string;
  status: 'completed' | 'current' | 'upcoming';
  icon: React.ReactNode;
  description: string;
  milestones: string[];
  targetMetric?: string;
  targetValue?: string;
}

const Roadmap: React.FC = () => {
  const [visiblePhases, setVisiblePhases] = useState<number[]>([]);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const phases: RoadmapPhase[] = [
    {
      id: 1,
      phase: 'Phase 1',
      title: 'Foundation',
      timeline: 'Q1-Q2 2024',
      status: 'current',
      icon: <Target className="w-6 h-6" />,
      description: 'Establish legal framework and core infrastructure',
      milestones: [
        'Finalize legal structure and regulatory counsel',
        'Secure banking and custody partnerships',
        'Develop and audit smart contracts on testnet',
        'Begin money transmitter license applications'
      ]
    },
    {
      id: 2,
      phase: 'Phase 2',
      title: 'Launch & Initial Growth',
      timeline: 'Q3 2024',
      status: 'upcoming',
      icon: <Zap className="w-6 h-6" />,
      description: 'Mainnet launch with institutional partners',
      milestones: [
        'Mainnet launch on Ethereum',
        'Initial minting by seed institutional partners',
        'List on 2-3 major CEXs and 5-10 DEXs',
        'Publish first monthly reserve attestation'
      ],
      targetMetric: 'Initial Market Cap',
      targetValue: '$50M'
    },
    {
      id: 3,
      phase: 'Phase 3',
      title: 'Expansion & Scaling',
      timeline: 'Q4 2024 - Q2 2025',
      status: 'upcoming',
      icon: <Globe className="w-6 h-6" />,
      description: 'Multi-chain deployment and DeFi integration',
      milestones: [
        'Expand to Solana, Avalanche, and Polygon',
        'Integrate with top DeFi protocols (Aave, Compound)',
        'Launch user-friendly redemption portal',
        'Scale institutional adoption'
      ],
      targetMetric: 'Target Market Cap',
      targetValue: '$500M'
    },
    {
      id: 4,
      phase: 'Phase 4',
      title: 'Ecosystem & Maturity',
      timeline: 'Q3 2025+',
      status: 'upcoming',
      icon: <CheckCircle className="w-6 h-6" />,
      description: 'Global expansion and advanced features',
      milestones: [
        'Achieve $1.5B+ market capitalization',
        'Explore Real-World Assets integration',
        'Develop governance mechanisms',
        'Pursue global regulatory compliance'
      ],
      targetMetric: 'Mature Market Cap',
      targetValue: '$1.5B+'
    }
  ];

  useEffect(() => {
    if (inView) {
      phases.forEach((_, index) => {
        setTimeout(() => {
          setVisiblePhases(prev => [...prev, index]);
        }, index * 200);
      });
    }
  }, [inView]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100 border-green-200';
      case 'current':
        return 'text-cyan-600 bg-cyan-100 border-cyan-200';
      default:
        return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getIconColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-white bg-gradient-to-r from-green-500 to-green-600';
      case 'current':
        return 'text-white bg-gradient-to-r from-cyan-500 to-blue-500';
      default:
        return 'text-gray-500 bg-gray-200';
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Development Roadmap
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our strategic journey from concept to global stablecoin ecosystem, 
            with clear milestones and measurable targets.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-gray-300"></div>

          <div className="space-y-16">
            {phases.map((phase, index) => (
              <div
                key={phase.id}
                className={`relative transform transition-all duration-700 ${
                  visiblePhases.includes(index)
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-8 opacity-0'
                }`}
              >
                {/* Timeline Dot */}
                <div className={`absolute left-6 w-4 h-4 rounded-full border-4 border-white ${
                  phase.status === 'completed' ? 'bg-green-500' :
                  phase.status === 'current' ? 'bg-cyan-500' : 'bg-gray-300'
                }`}></div>

                <div className="ml-20">
                  <div className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
                    <div className="flex flex-wrap items-center gap-4 mb-6">
                      <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(phase.status)}`}>
                        {phase.phase}
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{phase.timeline}</span>
                      </div>
                      {phase.targetMetric && (
                        <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full text-sm font-medium">
                          <Target className="w-4 h-4" />
                          {phase.targetValue}
                        </div>
                      )}
                    </div>

                    <div className="flex items-start gap-6 mb-6">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${getIconColor(phase.status)}`}>
                        {phase.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                        <p className="text-gray-600 text-lg">{phase.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {phase.milestones.map((milestone, mIndex) => (
                        <div key={mIndex} className="flex items-start gap-3">
                          {phase.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          ) : (
                            <Circle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                              phase.status === 'current' ? 'text-cyan-500' : 'text-gray-400'
                            }`} />
                          )}
                          <span className="text-gray-700">{milestone}</span>
                        </div>
                      ))}
                    </div>

                    {phase.targetMetric && (
                      <div className="mt-6 p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl border border-cyan-200">
                        <div className="flex items-center justify-between">
                          <span className="text-cyan-800 font-medium">{phase.targetMetric}</span>
                          <span className="text-cyan-600 font-bold text-lg">{phase.targetValue}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Join Our Journey
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Be Part of the Future of Digital Currency
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Stay updated on our progress and be among the first to experience the next generation of stablecoins.
          </p>
          <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 flex items-center gap-2 mx-auto">
            Get Notified
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;