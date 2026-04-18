import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import PlugPicksPreview from "../components/PlugPicksPreview";
import NewsletterTeaser from "../components/NewsletterTeaser";
import SubmitContentTeaser from "../components/SubmitContentTeaser";
import WorkWithUsTeaser from "../components/WorkWithUsTeaser";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-dark font-sans">
      <Header />
      <main className="flex-1 w-full flex flex-col items-center justify-start">
        {/* Plug Picks grid is now the main focus */}
        <PlugPicksPreview />
        {/* Newsletter and Submit CTAs as banners on the feed */}
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl justify-center my-8">
          <NewsletterTeaser />
          <SubmitContentTeaser />
        </div>
        {/* Hero and About sections below the grid */}
        <Hero />
        <About />
        <WorkWithUsTeaser />
      </main>
      <Footer />
    </div>
  );
}
