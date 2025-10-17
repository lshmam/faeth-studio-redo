import React from "react";

export const Footer: React.FC = (): React.JSX.Element => {
  return (
    <footer className="flex flex-col w-full max-w-[1294px] items-start gap-3 sm:gap-4 lg:gap-6">
      <div className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-[18px] sm:text-[22px] lg:text-[24px] xl:text-[27px] tracking-[-0.9px] sm:tracking-[-1.1px] lg:tracking-[-1.2px] xl:tracking-[-1.35px] leading-[normal]">
        faeth.studio
      </div>

      <a
        className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-[18px] sm:text-[22px] lg:text-[24px] xl:text-[27px] tracking-[-0.9px] sm:tracking-[-1.1px] lg:tracking-[-1.2px] xl:tracking-[-1.35px] leading-[normal] underline"
        href="mailto:create@faeth.studio"
        rel="noopener noreferrer"
        target="_blank"
      >
        create@faeth.studio
      </a>

      <div className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-[18px] sm:text-[22px] lg:text-[24px] xl:text-[27px] tracking-[-0.9px] sm:tracking-[-1.1px] lg:tracking-[-1.2px] xl:tracking-[-1.35px] leading-[normal]">
        Based in Vancouver, Canada
      </div>
    </footer>
  );
};
