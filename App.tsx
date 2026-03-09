
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene, UrbanMorphologyScene } from './components/UrbanWindScene';
import { MorphologyInteractive, CorrelationChart, MetaAnalysisWorkflow } from './components/Diagrams';
import { ArrowDown, Menu, X, Wind, Building, BarChart, Search, Globe, Award } from 'lucide-react';

const AuthorCard = ({ name, role, delay }: { name: string, role: string, delay: string }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up items-center p-8 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-xs hover:border-academic-blue/50" style={{ animationDelay: delay }}>
      <h3 className="font-serif text-2xl text-slate-900 text-center mb-3">{name}</h3>
      <div className="w-12 h-0.5 bg-academic-blue mb-4 opacity-60"></div>
      <p className="text-xs text-slate-500 font-bold uppercase tracking-widest text-center leading-relaxed">{role}</p>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-800 selection:bg-academic-blue selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F1F5F9]/90 backdrop-blur-md shadow-sm py-4 border-b border-slate-200' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-academic-blue rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm pb-1">W</div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              URBAN WIND <span className="font-normal text-slate-500">DYNAMICS</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-slate-600">
            <a href="#introduction" onClick={scrollToSection('introduction')} className="hover:text-academic-blue transition-colors cursor-pointer uppercase">Introduction</a>
            <a href="#science" onClick={scrollToSection('science')} className="hover:text-academic-blue transition-colors cursor-pointer uppercase">The Science</a>
            <a href="#impact" onClick={scrollToSection('impact')} className="hover:text-academic-blue transition-colors cursor-pointer uppercase">Impact</a>
            <a href="#authors" onClick={scrollToSection('authors')} className="hover:text-academic-blue transition-colors cursor-pointer uppercase">Authors</a>
            <a 
              href="https://doi.org/10.1016/j.scs.2024.106053" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-5 py-2 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
            >
              View Paper
            </a>
          </div>

          <button className="md:hidden text-slate-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F1F5F9] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#introduction" onClick={scrollToSection('introduction')} className="hover:text-academic-blue transition-colors cursor-pointer uppercase">Introduction</a>
            <a href="#science" onClick={scrollToSection('science')} className="hover:text-academic-blue transition-colors cursor-pointer uppercase">The Science</a>
            <a href="#impact" onClick={scrollToSection('impact')} className="hover:text-academic-blue transition-colors cursor-pointer uppercase">Impact</a>
            <a href="#authors" onClick={scrollToSection('authors')} className="hover:text-academic-blue transition-colors cursor-pointer uppercase">Authors</a>
            <a 
              href="https://doi.org/10.1016/j.scs.2024.106053" 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={() => setMenuOpen(false)} 
              className="px-6 py-3 bg-slate-900 text-white rounded-full shadow-lg cursor-pointer"
            >
              View Paper
            </a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(241,245,249,0.92)_0%,rgba(241,245,249,0.6)_50%,rgba(241,245,249,0.3)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-4 px-3 py-1 border border-academic-blue text-academic-blue text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/30">
            Sustainable Cities and Society • 2025
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight md:leading-[0.9] mb-8 text-slate-900 drop-shadow-sm">
            Urban Wind <br/><span className="italic font-normal text-slate-600 text-3xl md:text-5xl block mt-4">A Meta-Analysis of Neighborhood Morphology</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-700 font-light leading-relaxed mb-12">
            Synthesizing quantitative evidence to decipher how urban building layouts impact pedestrian-level wind environments.
          </p>
          
          <div className="flex justify-center">
             <a href="#introduction" onClick={scrollToSection('introduction')} className="group flex flex-col items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer">
                <span>EXPLORE STUDY</span>
                <span className="p-2 border border-slate-300 rounded-full group-hover:border-academic-blue transition-colors bg-white/50">
                    <ArrowDown size={16} />
                </span>
             </a>
          </div>
        </div>
      </header>

      <main>
        {/* Introduction */}
        <section id="introduction" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-slate-500 uppercase">Introduction</div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-slate-900">The Pedestrian Microclimate</h2>
              <div className="w-16 h-1 bg-academic-blue mb-6"></div>
            </div>
            <div className="md:col-span-8 text-lg text-slate-600 leading-relaxed space-y-6">
              <p>
                <span className="text-5xl float-left mr-3 mt-[-8px] font-serif text-academic-blue">A</span> global trend of declining wind speeds, driven by increasing surface roughness, is reshaping urban microclimates with profound implications. Pedestrian-level wind (PLW) speeds directly affect thermal comfort, air quality, and energy demands in our cities.
              </p>
              <p>
                While numerous studies have explored the relationship between urban form and wind performance, findings have often been contradictory. This research employs a rigorous <strong>meta-analysis</strong> of 18 selected studies to synthesize universal patterns and identify key morphological drivers of urban wind dynamics.
              </p>
            </div>
          </div>
        </section>

        {/* The Science: Meta-Analysis Workflow */}
        <section id="science" className="py-24 bg-slate-50 border-t border-slate-100">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-slate-600 text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-slate-200">
                        <Search size={14}/> METHODOLOGY
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-slate-900">The Meta-Analysis Approach</h2>
                    <p className="text-lg text-slate-600 leading-relaxed">
                       Following a systematic approach to synthesize effect size estimates from diverse academic databases, ensuring a comprehensive and standardized review.
                    </p>
                </div>
                <MetaAnalysisWorkflow />
            </div>
        </section>

        {/* The Science: Morphology */}
        <section className="py-24 bg-white overflow-hidden relative">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-slate-200">
                            <Building size={14}/> MORPHOLOGY
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-slate-900">Key Morphological Parameters</h2>
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                           The study identifies 12 morphological parameters, with <strong>Building Coverage Ratio (BCR)</strong>, <strong>Breathability (BRE)</strong>, and <strong>Sky View Factor (SVF)</strong> emerging as the most significant predictors of wind speed.
                        </p>
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            Higher building density (BCR) strongly correlates with reduced wind speeds, while increased breathability and sky exposure facilitate better ventilation at the pedestrian level.
                        </p>
                    </div>
                    <div>
                        <MorphologyInteractive />
                    </div>
                </div>
            </div>
        </section>

        {/* Results Section */}
        <section id="impact" className="py-24 bg-slate-900 text-slate-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="w-96 h-96 rounded-full bg-slate-600 blur-[100px] absolute top-[-100px] left-[-100px]"></div>
                <div className="w-96 h-96 rounded-full bg-academic-blue blur-[100px] absolute bottom-[-100px] right-[-100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                     <div className="order-2 lg:order-1">
                        <CorrelationChart />
                     </div>
                     <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-academic-blue text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-slate-700">
                            THE FINDINGS
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">Universal Correlations</h2>
                        <p className="text-lg text-slate-400 mb-6 leading-relaxed">
                            Our meta-analysis reveals that <strong>SVF</strong> ($r=0.50$) and <strong>BRE</strong> ($r=0.56$) are positively correlated with wind speed, while <strong>BCR</strong> ($r=-0.64$) shows a strong negative impact.
                        </p>
                        <p className="text-lg text-slate-400 leading-relaxed">
                            These findings provide a robust foundation for climate-sensitive urban design, allowing planners to quantitatively predict the impact of morphological changes on the local microclimate.
                        </p>
                     </div>
                </div>
            </div>
        </section>

        {/* Impact Section */}
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-slate-500 uppercase">Impact</div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-slate-900">Climate-Sensitive Design</h2>
                    <p className="text-lg text-slate-600">
                        Identifying thresholds where morphological changes significantly alter wind performance is crucial for sustainable urban development.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 bg-[#F1F5F9] rounded-2xl border border-slate-100">
                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-academic-blue mb-6">
                            <Wind size={24} />
                        </div>
                        <h4 className="font-serif text-xl mb-3 text-slate-900">Ventilation Zones</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">Delineating precinct ventilation zones based on quantitative morphological thresholds.</p>
                    </div>
                    <div className="p-8 bg-[#F1F5F9] rounded-2xl border border-slate-100">
                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-academic-blue mb-6">
                            <Globe size={24} />
                        </div>
                        <h4 className="font-serif text-xl mb-3 text-slate-900">Urban Resilience</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">Enhancing urban resilience to heat waves by optimizing natural ventilation through building layout.</p>
                    </div>
                    <div className="p-8 bg-[#F1F5F9] rounded-2xl border border-slate-100">
                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-academic-blue mb-6">
                            <BarChart size={24} />
                        </div>
                        <h4 className="font-serif text-xl mb-3 text-slate-900">Policy Guidance</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">Providing evidence-based guidelines for urban design regulations and climate-sensitive planning.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Authors Section */}
        <section id="authors" className="py-24 bg-[#E2E8F0] border-t border-slate-200">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center mb-16">
                    <Award className="text-academic-blue mb-4" size={32} />
                    <h2 className="font-serif text-4xl text-slate-900 text-center">The Research Team</h2>
                    <p className="text-slate-500 mt-4 uppercase tracking-widest text-xs font-bold">Huazhong University of Science and Technology & Wuhan University</p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-8">
                    <AuthorCard name="Yihan Wu" role="Lead Author" delay="0s" />
                    <AuthorCard name="Mu Wang" role="Co-Author" delay="0.1s" />
                    <AuthorCard name="Fanyi Kong" role="Co-Author" delay="0.2s" />
                    <AuthorCard name="Junqiao Kong" role="Co-Author" delay="0.3s" />
                    <AuthorCard name="Huimin Liu" role="Corresponding Author" delay="0.4s" />
                </div>

                <div className="mt-20 text-center">
                    <p className="text-slate-400 text-sm italic mb-8">"Synthesizing diverse evidence to strengthen the foundation for wind-sensitive urban design."</p>
                    <a 
                        href="https://doi.org/10.1016/j.scs.2024.106053" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-all hover:shadow-lg group"
                    >
                        READ FULL PAPER 
                        <ArrowDown size={18} className="-rotate-90 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-slate-500 border-t border-slate-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center text-slate-400 font-serif text-xs">W</div>
                <span className="text-xs tracking-widest uppercase font-bold">Urban Wind Dynamics Narrative</span>
            </div>
            <div className="text-[10px] uppercase tracking-widest font-medium">
                © 2025 Sustainable Cities and Society • Interactive Visualization
            </div>
            <div className="flex gap-6 text-xs uppercase tracking-widest font-bold">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
