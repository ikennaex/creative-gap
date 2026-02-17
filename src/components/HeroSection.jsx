import React from "react";
import { BsWhatsapp } from "react-icons/bs";

const HeroSection = () => {
  return (
    <section className="overflow-hidden pt-14">
      <div className="container mx-auto px-6 py-16 lg:py-24 text-white">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-customYellow">
              Not Getting <br className="hidden md:block" /> Paid as a Creative?
            </h1>

            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-semibold text-gray-100">
                Learn How to Attract Clients Who Actually Pay - Local &
                International.
              </p>

              <p className="text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                You’re talented. But talent without positioning and systems
                means inconsistent income. This free class shows you how to fix
                that.
              </p>
            </div>

            <div className="pt-4">
              <a target="_blank" href="https://chat.whatsapp.com/JTl5VLM6sROIIB4UhzZotT">
                <button className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg">
                  <BsWhatsapp size={20} />
                  Secure My Spot
                </button>
              </a>
              <p className="mt-4 text-sm font-medium text-gray-300 italic">
                Join the Free WhatsApp Class Now. Spots are limited.
              </p>
            </div>
          </div>

          {/* Image Content */}
          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div className="relative">
              {/* Optional: Simple glow effect behind the image */}
              <div className="absolute inset-0 bg-customYellow/10 blur-3xl rounded-full"></div>
              <img
                src="/images/banner.png"
                alt="Creative positioning masterclass"
                className="relative z-10 w-full h-auto rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
