import React from "react";
import Link from "next/link";
import { Card, CardContent } from "../../../components/ui/card";

type Project = {
  title: string;
  description: string;
  image: string;
  imageType: string;
  height: string;
  titleSize: string;
  titleTracking: string;
  overlayImage?: string;
  link?: string;
};

const projects: Project[] = [
  {
    title: "neucler",
    description: "Nootropics",
    image: "/rjlknkw2xomlgrnfn6v3w-1.png",
    imageType: "img",
    height: "h-72", // Changed to consistent height
    titleSize: "text-xl",
    titleTracking: "tracking-[-0.6px]",
    link: "/case/neucler",
  },
  {
    title: "jim coach",
    description: "Personal trainer in your pocket",
    image: "/Jim-Coach.png",
    imageType: "img",
    height: "h-72", // Changed to consistent height
    titleSize: "text-xl",
    titleTracking: "tracking-[-0.6px]",
    link: "/case/jim-coach",
  },
  {
    title: "ciselle",
    description: "Elegant Womenswear",
    image: "/ciselle.png",
    imageType: "img",
    height: "h-72", // Changed to consistent height
    titleSize: "text-xl",
    titleTracking: "tracking-[-0.6px]",
    link: "/case/ciselle",
  },
  {
    title: "be",
    description: "Industrial streetwear brand",
    image: "/Be.png",
    imageType: "img",
    height: "h-72", // Changed to consistent height
    titleSize: "text-xl",
    titleTracking: "tracking-[-0.6px]",
    link: "/case/be",
  },
  {
    title: "amp",
    description: "Sports Nutrition",
    image: "/amp.png",
    imageType: "img",
    height: "h-72", // Changed to consistent height
    titleSize: "text-xl",
    titleTracking: "tracking-[-0.6px]",
    link: "/case/amp",
  },
  {
    title: "Chakra",
    description: "Mindfulness wearbles and app",
    image: "/chakra-2.png", // You'll need to add a placeholder image
    imageType: "img",
    height: "h-72", // Changed to consistent height
    titleSize: "text-xl",
    titleTracking: "tracking-[-0.6px]",
    link: "/case/chakra",
  },
];

export const WorkSection = (): React.JSX.Element => {
  return (
    <section className="w-full py-2 px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 items-start justify-center gap-4 max-w-[1440px] mx-auto">
        {projects.map((project, index) => {
          const cardContent = (
            <Card
              key={index}
              className="w-full border-0 shadow-none bg-transparent hover:opacity-80 transition-opacity cursor-pointer"
            >
              <CardContent className="p-0 flex flex-col gap-2">
                <div
                  className="relative w-full aspect-[9/16] bg-[#c0820e99] rounded-[4px] overflow-hidden" // Changed height to aspect ratio and reduced border radius
                >
                  {project.imageType === "img" && (
                    <img
                      className="w-full h-full object-cover"
                      alt={project.title}
                      src={project.image}
                    />
                  )}
                  {project.imageType === "complex" && (
                    <div className="relative w-full h-full">
                      <img
                        className="absolute top-0 left-0 w-full h-full object-cover"
                        alt={project.title}
                        src={project.image}
                      />
                      <img
                        className="absolute top-12 left-10 w-36 h-full object-cover"
                        alt="Group"
                        src={project.overlayImage}
                      />
                    </div>
                  )}
                  {project.imageType === "svg" && (
                    <img
                      className="w-full h-full"
                      alt={project.title}
                      src={project.image}
                    />
                  )}
                </div>

                <h3
                  className={`[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black ${project.titleSize} ${project.titleTracking} leading-[normal] whitespace-nowrap`}
                >
                  {project.title}
                </h3>

                <p className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-sm tracking-[-0.42px] leading-[normal] mb-2">
                  {" "}
                  {/* Added mb-2 for bottom margin */}
                  {project.description}
                </p>
              </CardContent>
            </Card>
          );

          return project.link ? (
            <Link key={index} href={project.link}>
              {cardContent}
            </Link>
          ) : (
            cardContent
          );
        })}
      </div>
    </section>
  );
};
