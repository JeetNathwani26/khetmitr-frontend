import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/portfolio/promo.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-emerald-950 pt-24 text-white">
      <img src={heroImage} alt="Farmland" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/75 to-emerald-700/40" />

      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest">
            Empowering modern agriculture
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            One Platform for <span className="text-emerald-300">Farmers, Landowners,</span> and Growth
          </h1>
          <p className="mt-6 max-w-xl text-base text-emerald-50 sm:text-lg">
            KhetMitra connects idle land with skilled growers, helps managers run operations, and builds trust through transparent workflows.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/Register" className="rounded-full bg-white px-6 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-100">
              Join KhetMitra
            </Link>
            <a href="#work" className="rounded-full border border-white/60 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
              Explore Workflow
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-white/30 bg-white/10 p-6 backdrop-blur">
          <h2 className="text-xl font-semibold">Why teams choose us</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              ["500+", "Active farming partnerships"],
              ["95%", "Satisfaction from landowners"],
              ["24/7", "Support for crop planning"],
              ["Smart", "Data-led cultivation decisions"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-black/20 p-4">
                <p className="text-2xl font-bold text-emerald-200">{value}</p>
                <p className="text-sm text-emerald-50">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
