import React, { useEffect, useState } from "react";

const testimonials = [
  {
    text: "KhetMitra helped me find a reliable cultivation partner in less than a week.",
    author: "Meena Devi, Landowner",
  },
  {
    text: "Our crop planning got much better with organized task tracking and clear reporting.",
    author: "Arjun Singh, Farm Manager",
  },
  {
    text: "This is the easiest way to scale farming operations with trust and visibility.",
    author: "Rahul Patil, Grower",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentIndex((prev) => (prev + 1) % testimonials.length), 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="impact" className="bg-emerald-50 py-20">
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Real stories. Real agricultural impact.</h2>
        <p className="mt-3 text-slate-600">Trusted by farmers and landowners across the region.</p>

        <div className="relative mt-10">
          <div className="rounded-3xl bg-white p-8 text-left shadow-lg">
            <p className="text-lg italic text-slate-700">“{testimonials[currentIndex].text}”</p>
            <p className="mt-5 font-semibold text-emerald-700">{testimonials[currentIndex].author}</p>
          </div>
          <div className="mt-5 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Show testimonial ${index + 1}`}
                className={`h-2.5 rounded-full transition-all ${currentIndex === index ? "w-8 bg-emerald-600" : "w-2.5 bg-emerald-200"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
