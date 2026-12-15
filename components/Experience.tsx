import React from "react";
import { workExperience } from "@/data";

const Experience = () => {
  return (
    <section className="py-20 w-full relative z-10" id="experience">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-300 mb-2">
          {`// Experience & Milestones`}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-100">
          My <span className="text-cyan-300">work experience</span>
        </h2>
      </div>

      <div className="w-full grid lg:grid-cols-4 grid-cols-1 gap-6">
        {workExperience.map((card) => (
          <div
            key={card.id}
            className={`flex-1 text-slate-100 border border-[#1B2230] bg-[#0D1117] hover:border-cyan-400/40 transition rounded-xl overflow-hidden ${card.className}`}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center p-6 md:p-7 gap-5">
              <img
                src={card.thumbnail}
                alt={card.title}
                className="w-14 md:w-16 flex-shrink-0"
              />
              <div className="flex-grow">
                <h3 className="text-start text-lg md:text-xl font-bold text-slate-100">
                  {card.title}
                </h3>
                <p className="text-start text-slate-400 text-sm mt-2 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
