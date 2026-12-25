import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <Hero />
      <Suspense><About /></Suspense>
      <Suspense><Projects /></Suspense>
      <Suspense><Skills /></Suspense>
      <Suspense><Education /></Suspense>
      <Suspense><Certifications /></Suspense>
      <Suspense><Contact /></Suspense>
      <Footer />
    </main>
  );
}

