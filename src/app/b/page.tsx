'use client';

import { useState, useEffect, useCallback } from 'react';
import Header from '@/components/Header';
import ScrollProgress from '@/components/ScrollProgress';
import Hero from '@/components/Hero';
import LiveDemo from '@/components/LiveDemo';
import PainSection from '@/components/PainSection';
import ROICalculator from '@/components/ROICalculator';
import CaseStudy from '@/components/CaseStudy';
import ComparisonTable from '@/components/ComparisonTable';
import Industries from '@/components/Industries';
import AICallCenter from '@/components/AICallCenter';
import TrustSection from '@/components/TrustSection';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';
import ExitPopup from '@/components/ExitPopup';
import FloatingContacts from '@/components/FloatingContacts';
import SocialProof from '@/components/SocialProof';
import { reachGoal, GOALS } from '@/lib/goals';

export default function VersionB() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Scroll-depth goals
  useEffect(() => {
    const thresholds = [
      { pct: 25, goal: GOALS.SCROLL_25, fired: false },
      { pct: 50, goal: GOALS.SCROLL_50, fired: false },
      { pct: 75, goal: GOALS.SCROLL_75, fired: false },
      { pct: 100, goal: GOALS.SCROLL_100, fired: false },
    ];

    const onScroll = () => {
      const scrollPct =
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      thresholds.forEach((t) => {
        if (!t.fired && scrollPct >= t.pct) {
          t.fired = true;
          reachGoal(t.goal);
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Time-on-page goals
  useEffect(() => {
    const t30 = setTimeout(() => reachGoal(GOALS.TIME_30S), 30000);
    const t60 = setTimeout(() => reachGoal(GOALS.TIME_60S), 60000);
    return () => {
      clearTimeout(t30);
      clearTimeout(t60);
    };
  }, []);

  const handleFormSubmitted = useCallback(() => {
    setFormSubmitted(true);
  }, []);

  return (
    <>
      <ScrollProgress />
      <Header />

      <main>
        <Hero />
        <LiveDemo />
        <PainSection />
        <ROICalculator />
        <CaseStudy />
        <ComparisonTable />
        <Industries />
        <AICallCenter />
        <TrustSection />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />

      {/* Оверлеи */}
      <StickyCTA formSubmitted={formSubmitted} />
      <ExitPopup formSubmitted={formSubmitted} />
      <FloatingContacts />
      <SocialProof />
    </>
  );
}
