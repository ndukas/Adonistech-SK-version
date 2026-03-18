/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import HeroSection from '@/src/components/ui/glassmorphism-trust-hero';
import { 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Shield, 
  BarChart3, 
  Users, 
  Menu, 
  X,
  ChevronRight,
  Globe,
  Cpu,
  Layers
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-200 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <Zap size={24} fill="currentColor" />
          </div>
          <span className="text-xl font-display font-bold tracking-tight">NexusFlow</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Solutions', 'Pricing', 'About'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-slate-600 hover:text-indigo-600 px-4 py-2">Log in</button>
          <button className="bg-indigo-600 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100">
            Get Started Free
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {['Features', 'Solutions', 'Pricing', 'About'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-lg font-medium text-slate-900" onClick={() => setIsMobileMenuOpen(false)}>
                  {item}
                </a>
              ))}
              <hr className="border-slate-100" />
              <div className="flex flex-col gap-4">
                <button className="w-full text-center py-3 text-slate-600 font-medium">Log in</button>
                <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium">Get Started Free</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Zap className="text-amber-500" />,
      title: "Lightning Fast",
      description: "Our engine processes millions of events per second with sub-millisecond latency."
    },
    {
      icon: <Shield className="text-indigo-500" />,
      title: "Enterprise Security",
      description: "Bank-grade encryption and SOC2 compliance out of the box for your peace of mind."
    },
    {
      icon: <Layers className="text-emerald-500" />,
      title: "Modular Design",
      description: "Connect any tool in your stack with our pre-built integrations and robust API."
    },
    {
      icon: <Users className="text-rose-500" />,
      title: "Team Collaboration",
      description: "Built for teams of all sizes. Share workflows, templates, and insights instantly."
    },
    {
      icon: <Cpu className="text-blue-500" />,
      title: "AI Automation",
      description: "Let our AI suggest optimizations and build complex workflows from natural language."
    },
    {
      icon: <Globe className="text-cyan-500" />,
      title: "Global Scale",
      description: "Deploy your workflows across regions with automatic scaling and high availability."
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-[0.2em] mb-4">Core Capabilities</h2>
          <p className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">Everything you need to scale your operations.</p>
          <p className="text-lg text-slate-600">NexusFlow provides a comprehensive suite of tools designed to handle the most demanding enterprise workflows.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all"
            >
              <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "0",
      description: "Perfect for individuals and small side projects.",
      features: ["5 Workflows", "1,000 Events/mo", "Basic Analytics", "Community Support"],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Professional",
      price: "49",
      description: "For growing teams that need more power and control.",
      features: ["Unlimited Workflows", "50,000 Events/mo", "Advanced Analytics", "Priority Support", "Custom Integrations"],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Advanced features for large-scale organizations.",
      features: ["Unlimited Everything", "Dedicated Account Manager", "SLA Guarantee", "On-premise Options", "Custom Security"],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-[0.2em] mb-4">Pricing</h2>
          <p className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">Simple, transparent pricing for everyone.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`relative p-8 rounded-3xl border ${plan.popular ? 'border-indigo-600 shadow-2xl shadow-indigo-100' : 'border-slate-200'} flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-500 text-sm">{plan.description}</p>
              </div>
              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">{plan.price === 'Custom' ? '' : '$'}{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-slate-500 font-medium">/mo</span>}
                </div>
              </div>
              <div className="flex-grow mb-10">
                <ul className="space-y-4">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm text-slate-600">
                      <CheckCircle2 size={18} className="text-indigo-600 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-white mb-6">
              <Zap size={24} fill="currentColor" className="text-indigo-500" />
              <span className="text-xl font-display font-bold tracking-tight">NexusFlow</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              The next generation of workflow automation. Built for speed, security, and scale.
            </p>
            <div className="flex gap-4">
              {['twitter', 'github', 'linkedin'].map((social) => (
                <div key={social} className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer">
                  <div className="w-4 h-4 bg-current opacity-50" />
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">© 2026 NexusFlow Inc. All rights reserved.</p>
          <div className="flex gap-8 text-xs">
            <a href="#" className="hover:text-white transition-colors">Security</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      <main>
        <HeroSection />
        
        {/* Logo Cloud */}
        <section className="py-12 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-10">Trusted by the world's most innovative teams</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
              {['Stripe', 'Vercel', 'Airbnb', 'Slack', 'Linear', 'Figma'].map((brand) => (
                <span key={brand} className="text-xl md:text-2xl font-display font-bold text-slate-900">{brand}</span>
              ))}
            </div>
          </div>
        </section>

        <Features />

        {/* CTA Section */}
        <section className="py-24 bg-indigo-600 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-white rounded-full blur-3xl" />
          </div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Ready to transform your workflow?</h2>
            <p className="text-xl text-indigo-100 mb-12 max-w-2xl mx-auto">
              Join thousands of teams who have already optimized their operations with NexusFlow. Start your 14-day free trial today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-indigo-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl">
                Get Started for Free
              </button>
              <button className="bg-indigo-700 text-white border border-indigo-500 px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-800 transition-all">
                Talk to Sales
              </button>
            </div>
            <p className="mt-8 text-indigo-200 text-sm">No credit card required. Cancel anytime.</p>
          </div>
        </section>

        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
