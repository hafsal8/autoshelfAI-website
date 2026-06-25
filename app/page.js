import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import SystemArchitecture from "@/components/SystemArchitecture";
import AIAgent from "@/components/AIAgent";
import ProjectJourney from "@/components/ProjectJourney";
import Screenshots from "@/components/Screenshots";
import TechStack from "@/components/TechStack";
import LiveWorkflow from "@/components/LiveWorkflow";
import CaseStudy from "@/components/CaseStudy";
import FutureVision from "@/components/FutureVision";
import Team from "@/components/Team";
import GitHubSection from "@/components/GitHubSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#030712]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <SystemArchitecture />
        <AIAgent />
        <ProjectJourney />
        <Screenshots />
        <TechStack />
        <LiveWorkflow />
        <CaseStudy />
        <FutureVision />
        <Team />
        <GitHubSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
