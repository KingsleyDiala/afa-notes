'use client'
// Components
import { Header, Hero, Footer, Benefits, Steps, Table, AppOS, Pricing, CTA, Testimonials } from "@/components/Landing/sections";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Benefits />
      <Steps />
      <Table />
      <AppOS />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
