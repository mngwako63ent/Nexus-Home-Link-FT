/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  ShieldCheck, 
  Zap, 
  Settings, 
  Activity, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MapPin,
  Cpu,
  Layers,
  Search,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Technical Standards', href: '#standards' },
    { name: 'Compliance', href: '#compliance' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-navy/95 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-white font-bold text-xl tracking-tight">
              NEXUS <span className="text-electric">HOME-LINK FT</span>
            </span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-electric transition-colors text-sm font-medium uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-electric hover:bg-blue-600 text-white px-6 py-2.5 rounded-sm text-sm font-bold transition-all transform hover:scale-105">
              REQUEST TECHNICAL PROPOSAL
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-gray-300 hover:text-electric hover:bg-white/5"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <button className="w-full bg-electric text-white px-6 py-4 rounded-sm text-sm font-bold">
                  REQUEST TECHNICAL PROPOSAL
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-navy">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=2000"
          alt="Fibre Technician"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center space-x-2 bg-electric/10 border border-electric/20 px-3 py-1 rounded-full mb-6">
            <span className="w-2 h-2 bg-electric rounded-full animate-pulse"></span>
            <span className="text-electric text-xs font-bold uppercase tracking-widest">Precision Infrastructure</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Precision in <span className="text-electric">Every Pulse.</span>
          </h1>
          <p className="text-xl text-gray-300 mb-4 font-medium">
            Delivering last-mile excellence and core network integrity for South Africa’s leading Fibre Network Operators.
          </p>
          <p className="text-lg text-gray-400 mb-10 max-w-2xl">
            We specialize in Fusion Splicing, OLT Health Checks, and Drop-Cable Installations — ensuring uptime, optimized light levels, and zero-defect workmanship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-electric hover:bg-blue-600 text-white px-8 py-4 rounded-sm font-bold transition-all flex items-center justify-center group">
              Request Technical Proposal
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="border border-white/20 hover:bg-white/10 text-white px-8 py-4 rounded-sm font-bold transition-all">
              View Our Services
            </button>
          </div>
        </motion.div>
      </div>

      {/* Stats/Features Strip */}
      <div className="absolute bottom-0 left-0 w-full bg-white/5 backdrop-blur-sm border-t border-white/10 py-8 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {[
            { label: 'Splicing Accuracy', value: '< 0.02dB' },
            { label: 'Network Uptime', value: '99.99%' },
            { label: 'Core Capacity', value: '288+ Cores' },
            { label: 'Response Time', value: '24/7 Rapid' },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-gray-400 text-xs uppercase tracking-widest mb-1">{stat.label}</span>
              <span className="text-white text-2xl font-bold font-mono">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-electric uppercase tracking-[0.3em] mb-4">About Us</h2>
            <h3 className="text-4xl font-bold text-navy mb-8 leading-tight">
              Engineering the Backbone of Connectivity
            </h3>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p className="text-lg font-semibold text-navy">Our Mission: Precision in Every Pulse</p>
              <p>
                At Nexus Home-Link FT, we bridge the gap between world-class infrastructure and seamless end-user connectivity. Specializing in the Last Mile and core network maintenance, our team provides the technical backbone for South Africa’s leading Fibre Network Operators (FNOs).
              </p>
              <p>
                We understand that in telecommunications, uptime is the only metric that matters. That’s why we combine master-level Fusion Splicing, rigorous OLT Health Checks, and efficient Drop-Cable Installations with a commitment to zero-defect workmanship.
              </p>
            </div>
            
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="mt-1 bg-electric/10 p-1 rounded">
                  <CheckCircle2 className="text-electric" size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-navy">Technical Rigor</h4>
                  <p className="text-sm text-gray-500">Optimized light levels for maximum throughput.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="mt-1 bg-electric/10 p-1 rounded">
                  <CheckCircle2 className="text-electric" size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-navy">Compliance First</h4>
                  <p className="text-sm text-gray-500">Fully insured and H&S compliant operations.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="mt-1 bg-electric/10 p-1 rounded">
                  <CheckCircle2 className="text-electric" size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-navy">Rapid Response</h4>
                  <p className="text-sm text-gray-500">24/7 emergency restoration field teams.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="mt-1 bg-electric/10 p-1 rounded">
                  <CheckCircle2 className="text-electric" size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-navy">Calibrated Gear</h4>
                  <p className="text-sm text-gray-500">Fujikura / EXFO industry-standard tools.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&q=80&w=1000"
                alt="Fibre Optic Infrastructure"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-navy p-8 rounded-xl shadow-xl hidden md:block border border-white/10">
              <div className="text-electric text-4xl font-bold mb-1">3+</div>
              <div className="text-white text-sm font-bold uppercase tracking-widest">Years Industry Expertise</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      id: 1,
      title: "High-Precision Fusion Splicing & Testing",
      icon: <Zap className="text-electric" size={32} />,
      description: "Master-level splicing for core and access networks with rigorous verification protocols.",
      features: [
        "Core-Alignment Splicing (<0.02dB average loss)",
        "High-Core Count Splicing (144 & 288-core)",
        "OTDR Verification with as-built documentation",
        "Fault Localization (VFL & live-fiber identification)"
      ],
      specs: {
        standard: "G.652 & G.657",
        loss: "< 0.05dB",
        tooling: "Core-alignment",
        verification: "OTDR trace provided"
      }
    },
    {
      id: 2,
      title: "OLT & Exchange Infrastructure Management",
      icon: <Settings className="text-electric" size={32} />,
      description: "Comprehensive maintenance and auditing of active exchange equipment and optical paths.",
      features: [
        "Optical Power Audits (SFP Tx/Rx levels)",
        "Fiber Scoping & Cleaning",
        "Redundancy Testing",
        "Patch Management & labeling"
      ],
      specs: {
        tools: "Digital Fiber Microscope",
        testing: "Optical Power Meter",
        compliance: "Exchange safety protocols",
        documentation: "Maintenance checklist report"
      }
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-electric uppercase tracking-[0.3em] mb-4">Our Services</h2>
          <h3 className="text-4xl font-bold text-navy">Technical Excellence in Every Connection</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: service.id * 0.1 }}
              className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200 flex flex-col h-full"
            >
              <div className="mb-6">{service.icon}</div>
              <h4 className="text-2xl font-bold text-navy mb-4">{service.title}</h4>
              <p className="text-gray-600 mb-8">{service.description}</p>
              
              <ul className="space-y-4 mb-10 flex-grow">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-700 text-sm">
                    <ChevronRight size={16} className="text-electric mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="bg-navy p-6 rounded-xl border border-white/10">
                <h5 className="text-white text-xs font-bold uppercase tracking-widest mb-4 flex items-center">
                  <Activity size={14} className="mr-2 text-electric" />
                  Technical Specifications
                </h5>
                <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                  {Object.entries(service.specs).map(([key, value]) => (
                    <div key={key}>
                      <div className="text-gray-400 text-[10px] uppercase tracking-wider mb-0.5">{key}</div>
                      <div className="text-white text-xs font-mono font-medium">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Compliance = () => {
  return (
    <section id="compliance" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-electric uppercase tracking-[0.3em] mb-4">Standards</h2>
            <h3 className="text-4xl font-bold text-navy mb-8">
              Built on Standards. <br />Powered by Precision.
            </h3>
            <p className="text-gray-600 text-lg mb-10">
              We maintain the highest levels of industry compliance and utilize only the most advanced, calibrated hardware to ensure network integrity.
            </p>

            <div className="space-y-4">
              {[
                "Fully insured operations for large-scale infrastructure projects",
                "Strict Health & Safety (H&S) compliance protocols",
                "Industry-standard calibrated equipment (Fujikura / Sumitomo)",
                "EXFO and VIAVI testing hardware for precision verification",
                "Certified technicians with FNO-specific training"
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <ShieldCheck className="text-electric flex-shrink-0" size={20} />
                  <span className="text-navy font-medium text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="bg-slate-50 p-8 rounded-2xl flex flex-col items-center justify-center border border-slate-100 aspect-square">
                <Cpu className="text-navy mb-4" size={40} />
                <span className="text-navy font-bold text-center text-sm">Fujikura Splicers</span>
              </div>
              <div className="bg-navy p-8 rounded-2xl flex flex-col items-center justify-center border border-white/10 aspect-square">
                <Layers className="text-electric mb-4" size={40} />
                <span className="text-white font-bold text-center text-sm">EXFO Testing</span>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-navy p-8 rounded-2xl flex flex-col items-center justify-center border border-white/10 aspect-square">
                <Search className="text-electric mb-4" size={40} />
                <span className="text-white font-bold text-center text-sm">Fiber Scoping</span>
              </div>
              <div className="bg-slate-50 p-8 rounded-2xl flex flex-col items-center justify-center border border-slate-100 aspect-square">
                <ShieldCheck className="text-navy mb-4" size={40} />
                <span className="text-navy font-bold text-center text-sm">H&S Compliant</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-electric via-transparent to-transparent"></div>
      </div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            When Uptime Matters, <br /><span className="text-electric">Choose Precision.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Partner with a technical team that understands the critical nature of fibre infrastructure. Let's discuss your network requirements.
          </p>
          <button className="bg-electric hover:bg-blue-600 text-white px-10 py-5 rounded-sm font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-electric/20">
            Schedule Technical Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#050C16] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <span className="text-white font-bold text-2xl tracking-tight block mb-6">
              NEXUS <span className="text-electric">HOME-LINK FT</span>
            </span>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Specializing in the Last Mile and core network maintenance, providing the technical backbone for South Africa’s leading Fibre Network Operators.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Services</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-electric transition-colors">Fusion Splicing</a></li>
              <li><a href="#" className="hover:text-electric transition-colors">OLT Health Checks</a></li>
              <li><a href="#" className="hover:text-electric transition-colors">Drop-Cable Installation</a></li>
              <li><a href="#" className="hover:text-electric transition-colors">Network Auditing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Company</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#about" className="hover:text-electric transition-colors">About Us</a></li>
              <li><a href="#standards" className="hover:text-electric transition-colors">Technical Standards</a></li>
              <li><a href="#compliance" className="hover:text-electric transition-colors">Compliance</a></li>
              <li><a href="#" className="hover:text-electric transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-center">
                <Mail size={16} className="mr-3 text-electric" />
                info@nexushomelink.co.za
              </li>
              <li className="flex items-center">
                <Phone size={16} className="mr-3 text-electric" />
                +27 (0) 11 123 4567
              </li>
              <li className="flex items-start">
                <MapPin size={16} className="mr-3 text-electric mt-1" />
                Johannesburg, South Africa <br />Service Areas: Nationwide
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center text-gray-600 text-xs">
          <p>© {new Date().getFullYear()} Nexus Home-Link FT. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-navy selection:bg-electric/30 selection:text-navy">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Compliance />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
