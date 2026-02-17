import React from "react";
// Note: If you don't use Lucide or Heroicons, you can replace these with SVGs
import { XCircle, ArrowRight } from "lucide-react";

const AgitationSection = () => {
  return (
    <section className="bg-black/40 py-20 px-6 text-white">
      <div className="container mx-auto max-w-5xl">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-12 text-gray-100">
          Why Most Creatives{" "}
          <span className="text-customYellow ">Stay Broke</span>
        </h2>

        {/* The Pain Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {[
            "You rely on referrals",
            "You don’t know how to close confidently",
            "International payments feel complicated",
            "You don’t have a system for retainers",
            "You price emotionally, not strategically",
          ].map((point, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-red-500/50 transition-colors"
            >
              <XCircle className="text-red-500 mt-1 flex-shrink-0" size={20} />
              <p className="text-lg text-gray-300 font-medium leading-tight">
                {point}
              </p>
            </div>
          ))}
        </div>

        <p className="text-3xl">
          You don’t have an income problem. You have a positioning and systems
          problem.
        </p>
      </div>
    </section>
  );
};

export default AgitationSection;
