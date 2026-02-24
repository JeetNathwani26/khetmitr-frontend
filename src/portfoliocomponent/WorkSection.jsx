import React from "react";
import { FaLandmark, FaSeedling, FaUserTie } from "react-icons/fa";

const roles = [
  {
    title: "Landowners",
    description: "List available land, review proposals, and monitor cultivation progress with clarity.",
    icon: FaLandmark,
  },
  {
    title: "Managers",
    description: "Coordinate people, timelines, and productivity through structured workflows.",
    icon: FaUserTie,
  },
  {
    title: "Farmers",
    description: "Get matched with opportunities and focus on better crop outcomes season after season.",
    icon: FaSeedling,
  },
];

const WorkSection = () => {
  return (
    <section id="work" className="bg-emerald-50 py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">How KhetMitra works for everyone</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <article key={role.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-emerald-100">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{role.title}</h3>
                <p className="mt-2 text-slate-600">{role.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
