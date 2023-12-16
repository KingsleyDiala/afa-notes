'use client'
// Components
import {
    AppOS,
    Benefits,
    CTA,
    Footer,
    Header,
    Hero,
    Pricing,
    Steps,
    Table,
    Testimonials
} from "@/components/Landing/sections";
import {ScrollToTop} from "@/components/Landing/buttons";

// Hooks
import {useScrollIntoView} from "@mantine/hooks";
import Head from "next/head";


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
    // <main className="w-full h-full">
    //   <ScrollToTop />
    //   <Header hero={hero} benefits={benefits} solutions={solutions} downloads={downloads} pricing={pricing} testimonials={testimonials} />
    //   <Hero scroll={hero} />
    //   <Benefits scroll={benefits} />
    //   <Steps scroll={solutions} />
    //   <Table />
    //   <AppOS scroll={downloads} />
    //   <Pricing scroll={pricing} />
    //   <Testimonials scroll={testimonials} />
    //   <CTA />
    //   <Footer />
    // </main>
    <>
        <Head>
            {/* Google Analytics Script */}
            <script async src="https://www.googletagmanager.com/gtag/js?id=G-P2GB6H6VZP"></script>
            <script
                dangerouslySetInnerHTML={{
                    __html: `
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                   
                    gtag('config', 'G-P2GB6H6VZP');
                `,
                }}
            />
        </Head>

        {/* Your page layout, header, footer, etc. */}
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
    </>
  );
}
