'use client'
// Components
import { Header, Hero, Footer, Benefits, Steps, Table, AppOS, Pricing, CTA, Testimonials } from "@/components/Landing/sections";
import { ScrollToTop } from "@/components/Landing/ buttons";
import SignOut from "@/auth/utils/SignOut";

// Hooks
import { useScrollIntoView } from "@mantine/hooks";


export default function Home() {



  // Scroll to element functionality
  const hero = useScrollIntoView<HTMLDivElement>({
    offset: 30,
    duration: 1000,
    easing: (t) =>
      t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2,
  });
  const benefits = useScrollIntoView<HTMLDivElement>({
    offset: 30,
    duration: 1000,
    easing: (t) =>
      t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2,
  });
  const solutions = useScrollIntoView<HTMLDivElement>({
    offset: 0,
    duration: 1000,
    easing: (t) =>
      t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2,
  });
  const downloads = useScrollIntoView<HTMLDivElement>({
    offset: 30,
    duration: 2000,
    easing: (t) =>
      t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2,
  });
  const pricing = useScrollIntoView<HTMLDivElement>({
    offset: 30,
    duration: 2000,
    easing: (t) =>
      t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2,
  });
  const testimonials = useScrollIntoView<HTMLDivElement>({
    offset: 30,
    duration: 2000,
    easing: (t) =>
      t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2,
  });

  return (
    <main className="w-full h-full">
      <ScrollToTop />
      <Header hero={hero} benefits={benefits} solutions={solutions} downloads={downloads} pricing={pricing} testimonials={testimonials} />
      <Hero scroll={hero} />
      <Benefits scroll={benefits} />
      <Steps scroll={solutions} />
      <Table />
      <AppOS scroll={downloads} />
      <Pricing scroll={pricing} />
      <Testimonials scroll={testimonials} />
      <CTA />
      <Footer />
    </main>
  );
}
