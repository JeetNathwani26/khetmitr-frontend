import React from "react";

import img1 from "../assets/portfolio/img1.jpg";
import img2 from "../assets/portfolio/img2.jpg";
import img3 from "../assets/portfolio/img3.jpg";
import img4 from "../assets/portfolio/img4.jpg";
import img5 from "../assets/portfolio/img5.jpg";
import img6 from "../assets/portfolio/img6.jpg";

const images = [img1, img2, img3, img4, img5, img6];

const GallerySection = () => {
  return (
    <section id="gallery" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">Gallery</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Farms, people, and progress</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((src, index) => (
            <div key={index} className="group overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
              <img src={src} alt={`KhetMitra gallery ${index + 1}`} loading="lazy" className="h-72 w-full object-cover transition duration-500 group-hover:scale-110" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
