import Nav from "@/components/Nav";
import Journey from "@/components/Journey";
import { About, Contact, Hero, MortgageIQ, Projects } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-signal px-4 py-3 font-bold focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <MortgageIQ />
        <Projects />
        <Journey />
        <About />
      </main>
      <Contact />
    </>
  );
}
