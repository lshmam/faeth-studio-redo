import React from "react";

export const AboutUsSection = (): React.JSX.Element => {
  return (
    <section className="w-full px-4 [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-transparent text-3xl tracking-[-1.2px] leading-[normal] my-6">
      <h2 className="text-6xl tracking-[-1.2px] leading-[normal] max-w-[1440px] mx-auto">
        <span className="text-[#666666]">faeth</span>
        <span className="text-black">
          {" "}
          is a design and technology studio. We build products from zero to
          launch
        </span>
      </h2>
    </section>
  );
};
