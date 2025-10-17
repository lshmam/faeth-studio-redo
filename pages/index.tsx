import React, { useEffect, useState } from "react";
import { AboutUsSection } from "../components/sections/AboutUsSection";
import { ServicesSection } from "../components/sections/NavBar";
import { TeamSection } from "../components/sections/TeamSection";
import { Contact } from "../components/sections/Contact/Contact";
import { WorkSection } from "../components/sections/Work/WorkSection";
import { Services } from "../components/sections/Services/Services";
import { Footer } from "../components/sections/Footer/Footer";

const brandLogos = [
  {
    name: "ciselle",
    className:
      "[font-family:'Gemola-Regular',Helvetica] font-normal text-black text-2xl tracking-[-0.96px] leading-[normal]",
    containerClassName: "mt-3 w-[80px] h-[50px] ml-8",
  },
  {
    name: "JIM coach",
    className:
      "[font-family:'Bebas_Neue',Helvetica] font-normal text-black text-2xl leading-[normal] whitespace-nowrap",
    containerClassName: "mt-3 w-[120px] h-[50px] ml-6",
    spanClassName: "tracking-[1.2px]",
  },
  {
    name: "neucler",
    className:
      "[font-family:'Qurova_DEMO-Regular',Helvetica] font-normal text-black text-2xl tracking-[-1.2px] leading-[normal] whitespace-nowrap",
    containerClassName: "mt-3 w-[100px] h-[50px] ml-6",
  },
  {
    name: "amp",
    className:
      "[font-family:'Qurova_DEMO-Regular',Helvetica] font-normal text-black text-2xl tracking-[-1.2px] leading-[normal] whitespace-nowrap",
    containerClassName: "mt-3 w-[70px] h-[50px] ml-8",
  },
];

// Duplicate the logos for smooth infinite scroll
const duplicatedLogos = [...brandLogos, ...brandLogos, ...brandLogos];

const LandingPage: React.FC = () => {
  return (
    <div className="bg-white overflow-x-hidden w-full relative">
      {" "}
      {/* Removed min-w-[1440px] */}
      {/* Hero Section with Video */}
      <section className="relative w-full h-[75vh]">
        <ServicesSection />
        <div className="w-full h-full bg-neutral-200 flex items-center justify-center overflow-hidden">
          <video
            className="w-full h-full object-cover object-center"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/faeth-studio-hero-3.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>
      <AboutUsSection />
      {/* Logos Section */}
      <section className="relative w-full overflow-hidden px-4 sm:px-8 py-8 sm:py-12">
        <div className="relative w-full">
          <div
            className="flex gap-2 sm:gap-4 animate-marquee"
            style={
              {
                "--gap": "1rem",
                "--duration": "30s",
              } as React.CSSProperties
            }
          >
            {duplicatedLogos.map((logo, index) => (
              <div
                key={index}
                className="w-32 sm:w-40 h-16 sm:h-20 flex-shrink-0 flex bg-[#66666652] rounded-xl overflow-hidden"
              >
                <div
                  className={`${logo.containerClassName} scale-75 sm:scale-100`}
                >
                  {logo.spanClassName ? (
                    <span className={logo.spanClassName}>{logo.name}</span>
                  ) : (
                    <div className={logo.className}>{logo.name}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <TeamSection />
      {/* Our Work Title Section */}
      <section className="relative w-full px-4 sm:px-[43px] py-6 sm:py-8">
        <h2 className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-[#666666] text-3xl sm:text-5xl tracking-[-0.96px] leading-[normal] whitespace-nowrap text-center">
          Our Work
        </h2>
      </section>
      <WorkSection />
      {/* What We Do Section */}
      <section className="relative w-full px-4 sm:px-8 lg:px-[400px] py-6">
        <p className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-[#666666] text-2xl sm:text-4xl lg:text-5xl tracking-[-0.96px] leading-[1.2] text-center mb-2 mt-12 sm:mt-24">
          What we do.{" "}
          <span className="text-black tracking-[-0.54px] block sm:inline">
            We help brands and products move through each step of the pipeline
            with agility
          </span>
        </p>
      </section>
      <Services />
      <Contact />
      <Footer />
    </div>
  );
};

export default LandingPage;
