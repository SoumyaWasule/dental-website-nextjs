import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import ReviewsSection from "@/components/ReviewsSection";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <ReviewsSection />
      <CTA />
      <Contact />
    </>
  );
}
