import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatWeDo from "@/components/WhatWeDo";
import HowWeHelp from "@/components/HowWeHelp";
import RealStories from "@/components/RealStories";
import SupportCTA from "@/components/SupportCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <WhatWeDo />
      <HowWeHelp />
      <RealStories />
      <SupportCTA />
      <Footer />
    </div>
  );
};

export default Index;
