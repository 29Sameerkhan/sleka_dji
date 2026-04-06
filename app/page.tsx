import Footer from "../src/components/Footer";
import HeroSection from "../src/components/HeroSection";
import Navbar from "../src/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <Footer />
    </main>
  );
}
