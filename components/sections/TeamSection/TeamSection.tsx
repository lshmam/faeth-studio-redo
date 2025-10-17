import React from "react";
import { Button } from "../../../components/ui/button";

const services = [
  "Software Systems",
  "Ecommerce Websites",
  "Design Systems",
  "Digital Strategies",
  "Brand Narratives",
];

export const TeamSection = (): React.JSX.Element => {
  return (
    <section className="w-full flex flex-col items-center justify-center py-16 ">
      <div className="flex flex-col items-center">
        <h2 className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-[#666666] text-5xl tracking-[-0.96px] leading-[normal]">
          We design + build
        </h2>

        <div className="flex flex-col items-start gap-2 mt-2">
          {services.map((service, index) => (
            <div key={index} className="relative flex items-start">
              <div className="w-5 h-5 rounded-full border-2 border-solid border-black mt-1.5 flex-shrink-0" />
              <div className="ml-3 [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-4xl tracking-[-0.96px] leading-[normal] whitespace-nowrap">
                {service}
              </div>
            </div>
          ))}
        </div>

        <Button className="mt-6 w-32 h-10 rounded-lg bg-black hover:bg-black/90 text-white [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-sm tracking-[-0.42px] leading-[normal]">
          And More
        </Button>
      </div>
    </section>
  );
};
