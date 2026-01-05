"use client";

import { useState } from "react";
import About from "@/components/About";
import AcademicJourney from "@/components/AcademicJourney";
import Articles from "@/components/Articles";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Interests from "@/components/Interests";
import Loader from "@/components/Loader";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <SmoothScroll>
      <main className="min-h-screen bg-bg-primary text-text-primary selection:bg-accent-highlight selection:text-bg-primary">
        {loading && <Loader onComplete={() => setLoading(false)} />}

        {!loading && (
          <>
            <Hero />
            <About />
            <Interests />
            <AcademicJourney />
            <Articles />
            <Contact />
          </>
        )}
      </main>
    </SmoothScroll>
  );
}
