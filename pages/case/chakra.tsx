import {
  MinusCircleIcon,
  MoveRightIcon,
  PlusCircleIcon,
  ImageIcon,
} from "lucide-react";
import React, { useState, JSX } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { ServicesSection } from "../../components/sections/NavBar/NavBar";
import { Footer } from "../../components/sections/Footer/Footer";

const gridMedia = [
  {
    row: "row-[1_/_2]",
    col: "col-[1_/_3]",
    width: "w-full",
    height: "h-[300px] sm:h-[400px] lg:h-[667px]",
    type: "video",
    src: "/ciselle-hero.mp4",
    alt: "Ciselle brand video",
  },
  {
    row: "row-[2_/_3]",
    col: "col-[1_/_2]",
    width: "w-full",
    height: "h-[300px] sm:h-[400px] lg:h-[667px]",
    type: "image",
    src: "/ciselle-model.png",
    alt: "Ciselle product showcase",
  },
  {
    row: "row-[2_/_3]",
    col: "col-[2_/_3]",
    width: "w-full",
    height: "h-[300px] sm:h-[400px] lg:h-[667px]",
    type: "image",
    src: "/ciselle-logo-2.png",
    alt: "Fashion collection",
  },
  {
    row: "row-[3_/_4]",
    col: "col-[1_/_3]",
    width: "w-full",
    height: "h-[300px] sm:h-[400px] lg:h-[667px]",
    type: "image",
    src: "/ciselle-perfume.png",
    alt: "Brand lifestyle",
  },
  {
    row: "row-[4_/_5]",
    col: "col-[1_/_2]",
    width: "w-full",
    height: "h-[300px] sm:h-[400px] lg:h-[667px]",
    type: "image",
    src: "/ciselle-earring.png",
    alt: "Product details",
  },
  {
    row: "row-[4_/_5]",
    col: "col-[2_/_3]",
    width: "w-full",
    height: "h-[300px] sm:h-[400px] lg:h-[667px]",
    type: "video",
    src: "/ciselle-video-4.mp4",
    alt: "Brand story video",
  },
];

const moreWorkItems = [
  { name: "amp", href: "/case/amp" },
  { name: "be", href: "/case/be" },
  { name: "neucler", href: "/case/neucler" },
];

const WorkPage = (): JSX.Element => {
  const [isWorkDoneExpanded, setIsWorkDoneExpanded] = useState(false);
  const [isOutcomeExpanded, setIsOutcomeExpanded] = useState(false);

  return (
    <div className="relative bg-white">
      <ServicesSection />
      <div className="flex flex-col items-center gap-[222px] px-3 py-[39px] bg-white pt-70">
        <section className="w-full max-w-[1371px]">
          <h1 className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-[83px] tracking-[-3.32px] leading-[normal]">
            <span className="text-[#00000080] tracking-[-2.76px]">
              Chakra{" "}
            </span>
            <span className="text-black tracking-[-2.76px]">
              is a forward-thinking wearables brand at the forefront of health and wellness innovation, developing cutting-edge products like an anxiety-reducing necklace and 
              attention-monitoring wearables to empower users to live more mindful and balanced lives.{" "}
            </span>
            <span className="text-[#00000080] tracking-[-2.76px]">faeth </span>
            <span className="text-black tracking-[-2.76px]">
              developed this brand from concept to launch
            </span>
          </h1>
        </section>

        <section className="flex flex-col lg:flex-row items-start gap-4 sm:gap-6 lg:gap-2.5 w-full max-w-[1392px]">
          <div className="grid grid-cols-2 grid-rows-4 w-full lg:w-[933px] gap-[5px]">
            {gridMedia.map((media, index) => (
              <div
                key={index}
                className={`${media.row} ${media.col} ${media.width} ${media.height} bg-[#0000004c] rounded-[5px] overflow-hidden relative`}
              >
                {media.type === "video" ? (
                  <video
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                  >
                    <source src={media.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <img
                    className="w-full h-full object-cover"
                    src={media.src}
                    alt={media.alt}
                  />
                )}
              </div>
            ))}
          </div>

          <aside className="flex flex-col w-full lg:w-[320px] xl:w-[380px] items-start gap-3 sm:gap-4 lg:gap-[16px] lg:sticky lg:top-4 lg:self-start">
            <Card
              className="w-full bg-[#0000000d] rounded-[5px] border-0 cursor-pointer transition-all duration-300"
              onClick={() => setIsWorkDoneExpanded(!isWorkDoneExpanded)}
            >
              <CardContent
                className={`p-0 relative overflow-hidden transition-all duration-300 ${isWorkDoneExpanded ? "h-auto" : "h-[30px] sm:h-[30px] lg:h-[30px]"}`}
              >
                <div className="py-2 px-4">
                  <h2 className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-[18px] tracking-[-0.8px] sm:tracking-[-0.96px] lg:tracking-[-1.12px] leading-[normal]">
                    Work Done
                  </h2>
                  {isWorkDoneExpanded && (
                    <p className="mt-3 sm:mt-4 lg:mt-4 w-full [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-[18px] tracking-[-0.56px] sm:tracking-[-0.64px] lg:tracking-[-0.72px] leading-[normal]">
                      This project focused on the user experience (UX) and user interface (UI) design for the mobile applications that accompany Chakra's wearable devices.
                      This involved creating an intuitive and calming interface that allows users to easily track their wellness data, access guided meditations, and customize their device settings. The process included extensive user research, wireframing, prototyping, and usability testing to ensure a seamless and supportive user journey.
                    </p>
                  )}
                </div>
                {isWorkDoneExpanded ? (
                  <MinusCircleIcon className="absolute top-[6px] sm:top-[6px] lg:top-[6px] right-[16px] sm:right-[16px] lg:right-[16px] w-4 h-4 pointer-events-none" />
                ) : (
                  <PlusCircleIcon className="absolute top-[6px] sm:top-[6px] lg:top-[6px] right-[16px] sm:right-[16px] lg:right-[16px] w-4 h-4 pointer-events-none" />
                )}
              </CardContent>
            </Card>

            <Card
              className="w-full bg-[#0000000d] rounded-[5px] border-0 cursor-pointer transition-all duration-300"
              onClick={() => setIsOutcomeExpanded(!isOutcomeExpanded)}
            >
              <CardContent
                className={`p-0 relative overflow-hidden transition-all duration-300 ${isOutcomeExpanded ? "h-auto" : "h-[30px] sm:h-[30px] lg:h-[30px]"}`}
              >
                <div className="py-2 px-4">
                  <h2 className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-[18px] tracking-[-0.8px] sm:tracking-[-0.96px] lg:tracking-[-1.12px] leading-[normal]">
                    Outcome
                  </h2>
                  {isOutcomeExpanded && (
                    <p className="mt-3 sm:mt-4 lg:mt-4 w-full [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-[14px] sm:text-[16px] lg:text-[18px] tracking-[-0.56px] sm:tracking-[-0.64px] lg:tracking-[-0.72px] leading-[normal]">
                      The result is a highly-rated companion app that enhances the functionality and user experience of Chakra's wearables. User feedback has been overwhelmingly positive, with many highlighting the app's ease of use and the valuable insights it provides into their well-being. 
                      The successful integration of the app with the wearables has been a key factor in the brand's ability to deliver on its promise of promoting a more mindful and balanced lifestyle.
                    </p>
                  )}
                </div>
                {isOutcomeExpanded ? (
                  <MinusCircleIcon className="absolute top-[6px] sm:top-[6px] lg:top-[6px] right-[16px] sm:right-[16px] lg:right-[16px] w-4 h-4 pointer-events-none" />
                ) : (
                  <PlusCircleIcon className="absolute top-[6px] sm:top-[6px] lg:top-[6px] right-[16px] sm:right-[16px] lg:right-[16px] w-4 h-4 pointer-events-none" />
                )}
              </CardContent>
            </Card>

            <Card className="w-full sm:w-[180px] lg:w-[200px] xl:w-[226px] bg-black rounded-[5px] border-0">
              <CardContent className="p-0 h-[20px] sm:h-[20px] lg:h-[20px] relative overflow-hidden">
                <a
                  href="https://ciselle.co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative px-6 py-2 font-[400] text-white text-[14px] sm:text-[16px] lg:text-[18px] tracking-[-0.5px] leading-tight max-w-[90%]"
                >
                  ciselle.co
                </a>
              </CardContent>
            </Card>
          </aside>
        </section>

        <section className="flex flex-col w-full max-w-[1386px] items-start gap-3 sm:gap-4 lg:gap-[13px]">
          <h2 className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-[32px] sm:text-[42px] lg:text-[48px] xl:text-[57px] tracking-[-1.28px] sm:tracking-[-1.68px] lg:tracking-[-1.92px] xl:tracking-[-2.28px] leading-[normal]">
            More Work:
          </h2>

          {moreWorkItems.map((item, index) => (
            <Card
              key={index}
              className="w-full bg-[#0000000d] rounded-[5px] border-0 cursor-pointer transition-all duration-300 hover:opacity-80"
            >
              <CardContent className="p-0 h-[30px] sm:h-[30px] lg:h-[30px] relative overflow-hidden">
                <a
                  href={item.href}
                  className="block py-2 px-4 w-full h-full flex items-center justify-between [font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-[18px] tracking-[-0.8px] sm:tracking-[-0.96px] lg:tracking-[-1.12px] leading-[normal]"
                >
                  <span>{item.name}</span>
                  <MoveRightIcon className="w-4 h-4 flex-shrink-0" />
                </a>
              </CardContent>
            </Card>
          ))}
        </section>

        <Footer />
      </div>
    </div>
  );
};

export default WorkPage;
