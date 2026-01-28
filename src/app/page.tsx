"use client";

import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import AboutClinic from "@/components/AboutClinic";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <AboutClinic />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
