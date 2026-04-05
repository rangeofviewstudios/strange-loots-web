import LinktreeModal from "@/components/LinktreeModal";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Music from "@/components/Music";
import Merch from "@/components/Merch";
import Partnership from "@/components/Partnership";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <LinktreeModal />
      <Header />
      <main>
        <Hero />
        <About />
        <Music />
        <Merch />
        <Partnership />
      </main>
      <Footer />
    </>
  );
}
