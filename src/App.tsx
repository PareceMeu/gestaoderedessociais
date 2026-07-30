import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { AIAgentChat } from './components/AIAgentChat';
import { InstantAuditTool } from './components/InstantAuditTool';
import { InteractiveCalculator } from './components/InteractiveCalculator';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { PricingSection } from './components/PricingSection';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { Bot, MessageSquare, Sparkles, X } from 'lucide-react';

export default function App() {
  const [isFloatingChatOpen, setIsFloatingChatOpen] = useState(false);
  const [preFilledService, setPreFilledService] = useState<string>('');
  const [preFilledMessage, setPreFilledMessage] = useState<string>('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceAndContact = (serviceTitle: string) => {
    setPreFilledService(serviceTitle);
    scrollToSection('contacto');
  };

  const handleSelectPlanAndContact = (planName: string, details?: string) => {
    setPreFilledService(planName);
    if (details) {
      setPreFilledMessage(details);
    }
    scrollToSection('contacto');
  };

  const handlePreFillFromAgent = (agentTopic: string) => {
    setPreFilledMessage(agentTopic);
    scrollToSection('contacto');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
      {/* Fixed Sticky Navigation */}
      <Header
        onOpenChat={() => setIsFloatingChatOpen(true)}
        onScrollToSection={scrollToSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenChat={() => setIsFloatingChatOpen(true)}
          onScrollToSection={scrollToSection}
        />

        {/* Services Section */}
        <ServicesSection
          onSelectServiceAndContact={handleSelectServiceAndContact}
        />

        {/* Visual Content & Production Gallery */}
        <GallerySection
          onScrollToContact={(topic) => {
            if (topic) setPreFilledMessage(topic);
            scrollToSection('contacto');
          }}
        />

        {/* Embedded AI Agent Chat Section */}
        <AIAgentChat
          mode="section"
          onScrollToContact={() => scrollToSection('contacto')}
          onPreFillFormWithContext={handlePreFillFromAgent}
        />

        {/* Instant AI Profile Audit Tool */}
        <InstantAuditTool
          onScrollToContactWithTopic={(topic) => {
            setPreFilledMessage(topic);
            scrollToSection('contacto');
          }}
        />

        {/* Interactive Investment & ROI Calculator */}
        <InteractiveCalculator
          onSelectPlanAndPreFill={handleSelectPlanAndContact}
          onScrollToContact={() => scrollToSection('contacto')}
        />

        {/* Proven Case Studies & Social Proof */}
        <CaseStudiesSection
          onScrollToContact={() => scrollToSection('contacto')}
        />

        {/* Pricing Plans */}
        <PricingSection
          onSelectPlan={handleSelectPlanAndContact}
        />

        {/* Contact Form & Proposal Submission */}
        <ContactForm
          preFilledService={preFilledService}
          preFilledMessage={preFilledMessage}
        />
      </main>

      {/* Footer */}
      <Footer
        onScrollToSection={scrollToSection}
        onOpenChat={() => setIsFloatingChatOpen(true)}
      />

      {/* Floating Chat Widget Button & Drawer */}
      <div className="fixed bottom-5 right-5 z-50">
        {!isFloatingChatOpen ? (
          <button
            onClick={() => setIsFloatingChatOpen(true)}
            className="group relative px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center space-x-2.5 border border-blue-400/40"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <Bot className="w-5 h-5 text-blue-200" />
            <span className="hidden sm:inline">Sofia AI • Dúvidas & Orçamento</span>
            <span className="sm:hidden">Sofia AI</span>
          </button>
        ) : (
          <AIAgentChat
            mode="floating"
            isOpenFloating={isFloatingChatOpen}
            onCloseFloating={() => setIsFloatingChatOpen(false)}
            onScrollToContact={() => scrollToSection('contacto')}
            onPreFillFormWithContext={handlePreFillFromAgent}
          />
        )}
      </div>
    </div>
  );
}
