import React from "react";
import { FaHandshake, FaLeaf, FaShieldAlt } from "react-icons/fa";

const policies = [
  {
    icon: FaShieldAlt,
    title: "Secure by design",
    description: "Data protection and role-based access for every account.",
  },
  {
    icon: FaLeaf,
    title: "Sustainable decisions",
    description: "Encouraging responsible cultivation methods and long-term soil health.",
  },
  {
    icon: FaHandshake,
    title: "Fair collaboration",
    description: "Transparent agreements between landowners, managers, and growers.",
  },
];

const PolicySection = () => {
  return (
    <section id="policy" className="bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">Core principles that guide KhetMitra</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {policies.map((policy) => {
            const Icon = policy.icon;
            return (
              <article key={policy.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                  <Icon className="text-xl" />
                </div>
                <h3 className="text-xl font-semibold">{policy.title}</h3>
                <p className="mt-2 text-slate-300">{policy.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PolicySection;
