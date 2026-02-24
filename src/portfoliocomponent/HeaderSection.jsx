import React from "react";
import bgImage from "../assets/portfolio/farmer-bg.jpg";

const HeaderSection = () => {
  return (
    <section id="about" className="relative py-24">
      <img src={bgImage} alt="Team in field" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-emerald-900/80" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <div
          className="rounded-3xl border border-emerald-200/30 bg-white/10 p-8 text-white shadow-2xl backdrop-blur md:p-12"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-200">About KhetMitra</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Transforming agriculture with collaboration</h2>
          <p className="mt-5 text-base leading-relaxed text-emerald-50 sm:text-lg">
            We bridge the gap between landowners with uncultivated land and farmers looking for opportunity.
            KhetMitra supports planning, onboarding, communication, and trust so every acre can become productive and profitable.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeaderSection;
