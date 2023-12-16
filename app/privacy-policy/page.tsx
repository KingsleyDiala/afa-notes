"use client";
import React from "react";
import {ScrollToTop} from "@/components/Landing/buttons";

// Components
import {Footer, Header2, PrivacyPolicy as PrivacyPolicySection,} from "@/components/Landing/sections";

const PrivacyPolicy = () => {
  return (
    <main className="w-full h-full">
      <ScrollToTop />
      <Header2 />
      <PrivacyPolicySection />
      <Footer />
    </main>
  );
};

export default PrivacyPolicy;
