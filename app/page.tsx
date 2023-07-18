'use client'
// Components
import { Header, Hero, Footer, Benefits, Steps, Table, AppOS, Pricing, CTA } from "@/components/Landing/sections";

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
      <CTA />
      <Footer />
    </>
  );
}
