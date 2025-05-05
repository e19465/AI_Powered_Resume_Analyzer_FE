"use client";

import React from "react";
import Footer from "../shared/Footer";
import Navbar from "../shared/Navbar";
import AnimatedContainer from "../animated/AnimatedContainer";
import LoadingAnimated from "../animated/LoadingAnimated";

const SocialAuthLayout = ({
  titles,
  main_title,
}: {
  titles: string[];
  main_title: string;
}) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <div className="h-auto w-full overflow-x-hidden">
          <AnimatedContainer>
            <LoadingAnimated titles={titles} heading={main_title} />
          </AnimatedContainer>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SocialAuthLayout;
