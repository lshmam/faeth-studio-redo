import React from "react";
import { Button } from "../../../components/ui/button";

export const Contact = (): React.JSX.Element => {
  return (
    <section className="w-full flex flex-col bg-[#ff54001c] py-6 sm:py-8 lg:py-12 px-4 sm:px-8 lg:px-12">
      <h2 className="w-full max-w-md [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-[#00000066] text-2xl sm:text-3xl lg:text-4xl tracking-[-0.54px] leading-[1.2] mb-2 sm:mb-3">
        Want to work with us?
      </h2>

      <h3 className="w-full max-w-xl [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-2xl sm:text-3xl lg:text-4xl tracking-[-0.54px] leading-[1.2] mb-4 sm:mb-6">
        We would love to hear from you
      </h3>

      <Button className="w-32 sm:w-40 mt-2 sm:mt-4 rounded-[5px] h-16 sm:h-10 bg-black hover:bg-black/90 px-3 sm:px-4 py-1">
        <span className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-white text-sm sm:text-base tracking-[-0.42px] leading-[normal] whitespace-nowrap">
          Get in Touch
        </span>
      </Button>
    </section>
  );
};
