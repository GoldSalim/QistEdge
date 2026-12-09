import dynamic from 'next/dynamic';
import SectionReveal from '@/components/SectionReveal';

import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Industries from '@/components/sections/Industries';
import HalalInvestment from '@/components/sections/HalalInvestment';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Testimonials from '@/components/sections/Testimonials';
import Team from '@/components/Team';
import Insights from '@/components/sections/Insights';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';

const Hero = dynamic(() => import('@/components/sections/Hero'), {
  loading: () => <div style={{ height: '100vh', background: '#064e3b' }} />,
});

export default function Home() {
  return (
    <>
      <SectionReveal direction="none" delay={0.2}>
        <Hero />
      </SectionReveal>
      
      {/* ALL SECTIONS NOW SLIDE IN SMOOTHLY FROM THE LEFT */}
      <SectionReveal direction="left" delay={0.2}>
        <About />
      </SectionReveal>
      <SectionReveal direction="left" delay={0.2}>
        <Services />
      </SectionReveal>
      <SectionReveal direction="left" delay={0.2}>
        <Industries />
      </SectionReveal>
      <SectionReveal direction="left" delay={0.2}>
        <HalalInvestment />
      </SectionReveal>
      <SectionReveal direction="left" delay={0.2}>
        <WhyChooseUs />
      </SectionReveal>
      <SectionReveal direction="left" delay={0.2}>
        <Testimonials />
      </SectionReveal>
      <SectionReveal direction="left" delay={0.2}>
        <Team />
      </SectionReveal>
      <SectionReveal direction="left" delay={0.2}>
        <Insights />
      </SectionReveal>
      <SectionReveal direction="left" delay={0.2}>
        <FAQ />
      </SectionReveal>
      <SectionReveal direction="left" delay={0.2}>
        <Contact />
      </SectionReveal>
    </>
  );
}