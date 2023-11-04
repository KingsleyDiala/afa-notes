'use client'
import React from "react";
import { ScrollToTop } from "@/components/Landing/ buttons";

// Components
import {PrivacyPolicy as PrivacyPolicySection, Footer, Header2} from "@/components/Landing/sections";

const PrivacyPolicy = () => {
    return (
        <main className="w-full h-full">
            <ScrollToTop />
            <Header2/>
            <PrivacyPolicySection/>
            <Footer/>
        </main>
    );
};

export default PrivacyPolicy;