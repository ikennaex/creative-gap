import React from "react";

const CTASection = () => {
  return (
    <section className="bg-green-700 text-white py-20 px-6">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <p className="text-3xl font-semibold">Cost: FREE</p>

        <p className="text-lg">
          Click below and secure your spot before the group fills up.
        </p>

        <div className="pt-4">
          <a target="_blank" href="https://chat.whatsapp.com/JTl5VLM6sROIIB4UhzZotT">
            <button className="bg-white text-green-700 font-semibold px-8 py-4 rounded-lg text-lg hover:bg-green-100 transition duration-300">
              Join the WhatsApp Group Now
            </button>
          </a>
        </div>

        <p className="text-sm text-green-200 pt-4">
          Only join if you're serious about increasing your income in 2026.
        </p>
      </div>
    </section>
  );
};

export default CTASection;
