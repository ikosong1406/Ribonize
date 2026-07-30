import React, { useState } from 'react';
import { 
  FaPlay, 
  FaCheck, 
  FaMicrophone, 
  FaUser, 
  FaFileLines, 
  FaStar,
  FaXTwitter, 
  FaLinkedin, 
  FaFacebook 
} from 'react-icons/fa6';
import { HiSparkles } from 'react-icons/hi2';

export default function MemoLandingPage() {
  const [activeTab, setActiveTab] = useState('Real-time Note Taking');
  const [email, setEmail] = useState('');

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Replace this URL with your preferred image asset if needed
  const HERO_BG_IMAGE = "https://i.pinimg.com/1200x/72/28/00/7228004262b70da9008251c3d2629781.jpg";
  const GLOBE_BG_IMAGE = "https://i.pinimg.com/736x/ef/46/17/ef461779247ace5038b6e8cfbbefe88a.jpg";

  return (
    <div className="font-sans bg-[#FAF9FF] text-[#0F172A] min-h-screen antialiased selection:bg-[#6338F6] selection:text-white">
      
      {/* ==================== NAVIGATION BAR ==================== */}
      <nav className="sticky top-0 z-50 bg-[#FAF9FF]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#0F172A]">
            <div className="w-7 h-7 rounded-lg bg-[#6338F6] flex items-center justify-center text-white text-xs font-black shadow-sm">
              ░
            </div>
            memo.ai
          </a>

          <div className="hidden md:flex items-center gap-10 text-sm font-medium text-slate-600">
            <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-[#6338F6] transition-colors">About</a>
            <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="hover:text-[#6338F6] transition-colors">How It Works</a>
            <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hover:text-[#6338F6] transition-colors">Pricing</a>
            <a href="#customers" onClick={(e) => scrollToSection(e, 'customers')} className="hover:text-[#6338F6] transition-colors">Customers</a>
          </div>

          <a 
            href="#pricing" 
            onClick={(e) => scrollToSection(e, 'pricing')}
            className="bg-[#6338F6] hover:bg-[#5229E0] text-white font-medium text-sm px-6 py-2.5 rounded-full transition-all shadow-md shadow-[#6338F6]/25"
          >
            Try Now
          </a>
        </div>
      </nav>

      {/* ==================== HERO SECTION WITH GLOBAL BACKGROUND IMAGE ==================== */}
      <section id="about" className="relative pt-6 pb-20 px-6 overflow-hidden">
        
        {/* Full-bleed Global Hero Background Layer */}
        <div 
          className="absolute inset-0 pointer-events-none -z-10"
          style={{
            backgroundImage: `url('${HERO_BG_IMAGE}')`,
            backgroundPosition: 'center top',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            opacity: 0.25
          }}
        />

        {/* Gradient Overlay to seamlessly blend image into #FAF9FF background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9FF]/30 via-[#FAF9FF]/80 to-[#FAF9FF] pointer-events-none -z-10" />

        {/* Ambient Glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-[#E2D5FF] rounded-full blur-3xl -z-20 opacity-50 pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          {/* Top Badge */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE9FF] text-[#6338F6] text-xs font-semibold">
              <HiSparkles className="w-4 h-4 text-[#6338F6]" />
              <span>Top AI on Tech Companies</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-[#0F172A] tracking-tight leading-[1.1] text-center max-w-4xl mx-auto mb-16">
            Level Up <span className="text-[#6338F6]">Your</span> <br /> Team Meetings
          </h1>

          {/* Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-4 space-y-6">
              <p className="text-slate-600 text-base md:text-lg leading-relaxed font-normal">
                With Memo AI, you can summarize and take a note of your meetings.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button className="bg-[#6338F6] hover:bg-[#5229E0] text-white font-semibold px-7 py-3 rounded-full text-sm shadow-lg shadow-[#6338F6]/25 transition-all">
                  Try Now
                </button>
                <button className="bg-white hover:bg-slate-50 text-slate-700 font-medium px-6 py-3 rounded-full text-sm flex items-center gap-2 transition-all shadow-sm">
                  <FaPlay className="text-[#6338F6] text-xs" /> Watch Demo
                </button>
              </div>
            </div>

            {/* Center Column - Clean Mobile/Card UI Mockup */}
            <div className="lg:col-span-4 flex justify-center my-6 lg:my-0 relative">
              <div className="relative w-full max-w-[290px]">
                
                {/* Inner Card Screen */}
                <div className="bg-white/90 backdrop-blur-md rounded-[32px] p-3.5 shadow-2xl shadow-purple-900/10 space-y-3">
                  
                  {/* Speaker Video Call Cards */}
                  <div className="space-y-2">
                    <div className="relative rounded-2xl overflow-hidden h-36">
                      <img 
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" 
                        alt="Speaker" 
                        className="w-full h-full object-cover" 
                      />
                      <span className="absolute bottom-2 left-2 bg-black/40 backdrop-blur-md text-white text-[9px] px-2 py-0.5 rounded-full">
                        Natalie
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <img 
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" 
                        alt="Speaker 2" 
                        className="rounded-xl h-20 w-full object-cover" 
                      />
                      <img 
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80" 
                        alt="Speaker 3" 
                        className="rounded-xl h-20 w-full object-cover" 
                      />
                    </div>
                  </div>

                  {/* Talk Percentage Tag */}
                  <div className="bg-[#6338F6] rounded-2xl p-3 text-center text-white shadow-md">
                    <div className="text-2xl font-extrabold">72%</div>
                    <div className="text-[9px] opacity-80 uppercase tracking-wider font-semibold">Talk Percentages</div>
                  </div>

                </div>

                {/* Floating Overlaid Badge 1 (Top Left) */}
                <div className="absolute -top-6 -left-12 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl shadow-purple-900/10 hidden sm:block w-48 z-20">
                  <div className="text-[10px] text-slate-500 font-semibold mb-2">Speaking Time Distribution</div>
                  <div className="flex items-end gap-1.5 h-10 justify-between px-1">
                    <div className="bg-[#EFE9FF] w-2.5 rounded-t h-[40%]"></div>
                    <div className="bg-[#6338F6] w-2.5 rounded-t h-[90%]"></div>
                    <div className="bg-[#EFE9FF] w-2.5 rounded-t h-[60%]"></div>
                    <div className="bg-[#6338F6] w-2.5 rounded-t h-[100%]"></div>
                  </div>
                </div>

                {/* Floating Overlaid Badge 2 (Top Right) */}
                <div className="absolute top-8 -right-14 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl shadow-purple-900/10 hidden sm:block w-52 z-20 text-[10px] space-y-1">
                  <div className="font-bold text-[#6338F6] flex items-center gap-1">
                    <HiSparkles /> Summary
                  </div>
                  <div className="font-semibold text-slate-800">Agenda</div>
                  <p className="text-slate-500 text-[9px] leading-relaxed">
                    Q4 Marketing Plan Discussion with focus on Holiday Promotions.
                  </p>
                </div>

              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-4 space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#EFE9FF] text-[#6338F6] flex items-center justify-center shrink-0 font-bold">
                  <FaUser size={14} />
                </div>
                <div>
                  <h3 className="font-bold text-[#0F172A] mb-1">Turn Conversations into Actions</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Transforms casual conversations and ensuring every decision drives meet results.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#EFE9FF] text-[#6338F6] flex items-center justify-center shrink-0 font-bold">
                  <FaFileLines size={14} />
                </div>
                <div>
                  <h3 className="font-bold text-[#0F172A] mb-1">Data-Driven Meeting Insights</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Analyzes patterns across all your meetings to help you build better collaboration habits.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Brand Logos Bar */}
          <div className="mt-20 pt-8 flex flex-wrap items-center justify-center gap-10 md:gap-16 opacity-80">
            <img src="https://placehold.co/120x35/transparent/1e293b?text=ClickUp" alt="ClickUp Logo" className="h-7 object-contain" />
            <img src="https://placehold.co/100x35/transparent/1e293b?text=zoom" alt="Zoom Logo" className="h-7 object-contain" />
            <img src="https://placehold.co/120x35/transparent/1e293b?text=Google+Meet" alt="Google Meet Logo" className="h-7 object-contain" />
            <img src="https://placehold.co/100x35/transparent/1e293b?text=Slack" alt="Slack Logo" className="h-7 object-contain" />
          </div>
        </div>
      </section>

      {/* ==================== FEATURE SECTION 1 ==================== */}
      <section id="how-it-works" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#6338F6] mb-2 block">
            WHAT SET US APART
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">
            Great Meetings Deserve Better than "Reply All" Email Chains
          </h2>
          <p className="text-slate-500 text-sm md:text-base">
            Our AI assistant takes notes with the precision of a veteran secretary and the insights of a business analyst.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Feature Image */}
          <div className="md:col-span-4 rounded-3xl overflow-hidden bg-slate-200 min-h-[280px]">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
              alt="Working Team" 
              className="w-full h-full object-cover" 
            />
          </div>

          {/* Integration Card */}
          <div className="md:col-span-4 bg-[#F4F0FF] p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">Integration</h3>
              <p className="text-slate-500 text-sm">Memo Integrated with Many Meeting App</p>
            </div>
            <div className="flex items-center justify-between pt-8">
              <img src="https://placehold.co/40x40/6338F6/ffffff?text=Teams" alt="MS Teams" className="w-10 h-10 rounded-full shadow-sm" />
              <img src="https://placehold.co/40x40/2D8CFF/ffffff?text=Zoom" alt="Zoom" className="w-10 h-10 rounded-full shadow-sm" />
              <img src="https://placehold.co/40x40/4A154B/ffffff?text=Slack" alt="Slack" className="w-10 h-10 rounded-full shadow-sm" />
              <img src="https://placehold.co/40x40/00832D/ffffff?text=Meet" alt="Google Meet" className="w-10 h-10 rounded-full shadow-sm" />
            </div>
          </div>

          {/* 500K+ Users Card with Globe Background */}
          <div className="md:col-span-4 rounded-3xl relative overflow-hidden flex flex-col justify-between p-8 text-white shadow-xl shadow-[#6338F6]/20 min-h-[280px]">
            <div 
              className="absolute inset-0 bg-cover bg-center -z-20"
              style={{ backgroundImage: `url('${GLOBE_BG_IMAGE}')` }}
            />
            {/* <div className="absolute inset-0 bg-[#6338F6]/85 -z-10" /> */}

            <div className="relative z-10">
              <h3 className="text-5xl font-extrabold mb-2">500K+</h3>
              <p className="text-black text-sm font-medium">Active User Around The World</p>
            </div>
          </div>

        </div>
      </section>

      {/* ==================== FEATURE SECTION 2 ==================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6338F6] mb-2 block">
              WHAT SET US APART
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">
              Stop watching recordings. <br /> Start moving forward.
            </h2>
            <p className="text-slate-500 text-sm md:text-base">
              Our AI assistant takes notes with the precision of a veteran secretary and the insights of a business analyst.
            </p>
          </div>

          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {['Real-time Note Taking', 'Smart Summaries', 'Visual Insights'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${
                  activeTab === tab 
                    ? 'bg-[#6338F6] text-white shadow-md' 
                    : 'bg-[#F4F0FF] text-[#6338F6] hover:bg-[#EAE4FF]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative rounded-3xl overflow-hidden max-w-4xl mx-auto shadow-2xl shadow-purple-900/10 bg-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80" 
              alt="Meeting Showcase" 
              className="w-full h-[450px] object-cover" 
            />
            
            <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg max-w-xs text-xs hidden sm:block">
              <div className="flex items-center gap-2 mb-2 text-[#6338F6] font-bold">
                <FaMicrophone /> Hearing...
              </div>
              <p className="text-slate-600 leading-relaxed">
                "Natalie: Hi Tom, hope you're having a good day! I wanted to discuss the Q4 marketing plan with you and the team."
              </p>
            </div>

            <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg text-xs hidden sm:block">
              <div className="font-bold text-[#0F172A] mb-1">On Progress Meeting</div>
              <div className="text-slate-500 text-[11px] mb-3">Annual Meeting - Q4 Meetings...</div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-[#6338F6] border-2 border-white"></div>
                  <div className="w-6 h-6 rounded-full bg-amber-500 border-2 border-white"></div>
                </div>
                <span className="text-slate-500 font-medium">+3 others</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section id="customers" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#6338F6] mb-2 block">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote: "Memo AI transformed how our product team tracks action items after daily standups. It saves us at least 5 hours a week!",
              author: "Sarah Jenkins",
              role: "Product Lead at TechFlow",
              avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
            },
            {
              quote: "The automated agendas and talk-time distribution stats have dramatically improved our meeting discipline across departments.",
              author: "Marcus Chen",
              role: "Head of Operations at Vantage",
              avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80"
            },
            {
              quote: "Seamless integrations with Zoom and Slack mean our entire organization was onboarded in under 10 minutes.",
              author: "Elena Rostova",
              role: "Engineering Director at Synthetix",
              avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80"
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-amber-400 gap-1 text-sm">
                  {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed font-normal">
                  "{item.quote}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 mt-6">
                <img src={item.avatar} alt={item.author} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-xs text-[#0F172A]">{item.author}</h4>
                  <p className="text-[11px] text-slate-400">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== PRICING ==================== */}
      <section id="pricing" className="py-20 bg-[#FAF9FF] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6338F6] mb-2 block">
              PRICING
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">
              Prices for Memo Service
            </h2>
            <p className="text-slate-500 text-sm">
              Choose the service that suits your needs, from personal needs to enterprises
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-white p-8 rounded-3xl shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#0F172A]">Starter</h3>
                <p className="text-xs text-slate-400 mb-6">Perfect for small teams</p>
                <div className="text-3xl font-extrabold text-[#0F172A] mb-6">
                  $15 <span className="text-xs font-normal text-slate-400">/month</span>
                </div>
                <ul className="space-y-3 text-xs text-slate-600 mb-8">
                  <li className="flex items-center gap-2"><FaCheck className="text-[#6338F6]" /> 10 hours of meeting coverage</li>
                  <li className="flex items-center gap-2"><FaCheck className="text-[#6338F6]" /> Basic summaries and action items</li>
                  <li className="flex items-center gap-2"><FaCheck className="text-[#6338F6]" /> Basic analytics and visuals</li>
                  <li className="flex items-center gap-2"><FaCheck className="text-[#6338F6]" /> CSV export</li>
                </ul>
              </div>
              <button className="w-full py-3 rounded-full bg-[#6338F6] text-white font-semibold text-xs hover:bg-[#5229E0] transition-all">
                Choose Plan
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-[#6338F6] text-white p-8 rounded-3xl shadow-xl shadow-[#6338F6]/30 flex flex-col justify-between relative transform md:-translate-y-2">
              <span className="absolute -top-3 right-6 bg-[#3B1BA3] text-purple-100 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <HiSparkles /> Best Value
              </span>
              <div>
                <h3 className="text-lg font-bold">Pro</h3>
                <p className="text-xs text-purple-200 mb-6">For the meeting warriors</p>
                <div className="text-3xl font-extrabold mb-6">
                  $29 <span className="text-xs font-normal text-purple-200">/month</span>
                </div>
                <ul className="space-y-3 text-xs text-purple-100 mb-8">
                  <li className="flex items-center gap-2"><FaCheck className="text-white" /> Advanced analytics and visualizations</li>
                  <li className="flex items-center gap-2"><FaCheck className="text-white" /> Unlimited meeting coverage</li>
                  <li className="flex items-center gap-2"><FaCheck className="text-white" /> Priority support</li>
                  <li className="flex items-center gap-2"><FaCheck className="text-white" /> Team collaboration features</li>
                </ul>
              </div>
              <button className="w-full py-3 rounded-full bg-white text-[#6338F6] font-bold text-xs hover:bg-purple-50 transition-all">
                Choose Plan
              </button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white p-8 rounded-3xl shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#0F172A]">Enterprise</h3>
                <p className="text-xs text-slate-400 mb-6">Built for organizations</p>
                <div className="text-2xl font-extrabold text-[#0F172A] mb-6">
                  Contact us
                </div>
                <ul className="space-y-3 text-xs text-slate-600 mb-8">
                  <li className="flex items-center gap-2"><FaCheck className="text-[#6338F6]" /> Custom integration</li>
                  <li className="flex items-center gap-2"><FaCheck className="text-[#6338F6]" /> Advanced security features</li>
                  <li className="flex items-center gap-2"><FaCheck className="text-[#6338F6]" /> Dedicated success manager</li>
                  <li className="flex items-center gap-2"><FaCheck className="text-[#6338F6]" /> Custom AI training</li>
                </ul>
              </div>
              <button className="w-full py-3 rounded-full bg-[#6338F6] text-white font-semibold text-xs hover:bg-[#5229E0] transition-all">
                Contact for pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BOTTOM CTA BANNER ==================== */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <div className="bg-[#0F172A] rounded-[36px] p-10 md:p-14 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden relative shadow-2xl">
          <div className="lg:col-span-7 space-y-6 z-10">
            <div className="flex items-center gap-2 text-lg font-bold">
              <div className="w-6 h-6 rounded bg-[#6338F6] text-white flex items-center justify-center text-xs font-black">
                ░
              </div>
              memo.ai
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
              Ready to Transform Your Meetings?
            </h2>
            <p className="text-slate-400 text-sm max-w-lg leading-relaxed">
              Stop letting valuable insights slip through the cracks. Start capturing the complete picture with Memo AI. Try it free for 14 days.
            </p>
            <button className="bg-[#6338F6] hover:bg-[#5229E0] text-white font-bold px-8 py-3.5 rounded-full text-sm transition-all shadow-lg shadow-[#6338F6]/30">
              Try for free
            </button>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-white pt-16 pb-12 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Newsletter Row */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-12">
            <div>
              <h4 className="font-bold text-[#0F172A] text-sm mb-1">Subscribe to our newsletter</h4>
              <p className="text-xs text-slate-400">Find out what we do every week!</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2 w-full md:w-auto">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Insert your email" 
                className="bg-[#FAF9FF] text-xs rounded-full px-4 py-3 focus:outline-none w-full md:w-64"
              />
              <button className="bg-[#6338F6] hover:bg-[#5229E0] text-white font-medium text-xs px-6 py-3 rounded-full shrink-0 transition-all">
                Subscribe
              </button>
            </form>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-xs pb-12">
            <div className="col-span-2 space-y-4">
              <div className="flex items-center gap-2 font-bold text-base text-[#0F172A]">
                <div className="w-6 h-6 rounded bg-[#6338F6] text-white flex items-center justify-center text-xs">
                  ░
                </div>
                memo.ai
              </div>
              <p className="text-slate-400 text-xs max-w-xs leading-relaxed">
                Empowering modern teams with AI-driven meeting intelligence, action tracking, and real-time notes.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-[#0F172A]">Product</h5>
              <ul className="space-y-2 text-slate-500">
                <li><a href="#" className="hover:text-[#6338F6]">Real-time Notes</a></li>
                <li><a href="#" className="hover:text-[#6338F6]">AI Summaries</a></li>
                <li><a href="#" className="hover:text-[#6338F6]">Integrations</a></li>
                <li><a href="#" className="hover:text-[#6338F6]">Pricing</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-[#0F172A]">Company</h5>
              <ul className="space-y-2 text-slate-500">
                <li><a href="#" className="hover:text-[#6338F6]">About Us</a></li>
                <li><a href="#" className="hover:text-[#6338F6]">Careers</a></li>
                <li><a href="#" className="hover:text-[#6338F6]">Blog</a></li>
                <li><a href="#" className="hover:text-[#6338F6]">Press</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-[#0F172A]">Legal</h5>
              <ul className="space-y-2 text-slate-500">
                <li><a href="#" className="hover:text-[#6338F6]">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-[#6338F6]">Terms of Service</a></li>
                <li><a href="#" className="hover:text-[#6338F6]">Security</a></li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>© 2024 Memo.ai, LLC. All rights reserved.</div>
            <div className="flex items-center gap-5 text-slate-400">
              <a href="#" className="hover:text-[#6338F6]"><FaXTwitter size={15} /></a>
              <a href="#" className="hover:text-[#6338F6]"><FaLinkedin size={15} /></a>
              <a href="#" className="hover:text-[#6338F6]"><FaFacebook size={15} /></a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}