import React, { useState } from "react";
import Link from "next/link"; // Import the Link component
import { Button } from "../../../components/ui/button";
import { Menu, X } from "lucide-react";

// Updated navigation items with correct routes for the Pages Router
const navigationItems = [
  { label: "faeth.studio", href: "/" }, // Homepage
  { label: "work", href: "/work" },
  { label: "about", href: "/about" },
  { label: "services", href: "/services" },
];

export const ServicesSection = (): React.JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-10 w-full py-4 px-4 sm:px-8">
      <div className="flex items-center justify-between gap-4">
        {/* Desktop Navigation */}
        <div className="hidden sm:inline-flex items-center gap-6 px-3 py-2 bg-white/50 rounded-lg overflow-hidden">
          {navigationItems.map((item) => (
            <Link // Use Link component instead of <a>
              key={item.label}
              href={item.href}
              className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-sm tracking-[-0.28px] leading-[normal] whitespace-nowrap hover:opacity-70 transition-opacity"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="sm:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>

        {/* Get in Touch Button (assuming this might go to a contact page or trigger a modal) */}
        {/* If it's a page, use <Link> as well */}
        <Link href="/contact">
          <Button className="hidden sm:flex h-10 px-6 py-2 bg-black hover:bg-black/90 rounded-[5px]">
            <span className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-white text-sm tracking-[-0.42px] leading-[normal] whitespace-nowrap">
              Get in Touch
            </span>
          </Button>
        </Link>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="sm:hidden absolute top-full left-0 right-0 bg-white/90 backdrop-blur-sm mt-4">
          <div className="flex flex-col p-4 gap-4">
            {navigationItems.map((item) => (
              <Link // Use Link component here as well
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)} // Optional: close menu on click
                className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-black text-lg tracking-[-0.28px] leading-[normal] hover:opacity-70 transition-opacity"
              >
                {item.label}
              </Link>
            ))}
             <Link href="/contact">
              <Button className="w-full h-10 px-6 py-2 bg-black hover:bg-black/90 rounded-[5px] mt-2">
                <span className="[font-family:'Neue_Montreal-Regular',Helvetica] font-normal text-white text-sm tracking-[-0.42px] leading-[normal] whitespace-nowrap">
                  Get in Touch
                </span>
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};