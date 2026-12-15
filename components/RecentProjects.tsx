"use client";

import { useState } from "react";
import { FaChevronDown, FaChevronUp, FaLocationArrow } from "react-icons/fa6";
import { projects } from "@/data";
import MagicButton from "./ui/MagicButton";

const INITIAL_VISIBLE_COUNT = 4;

const FILTER_TABS = [
  { key: "all", label: "All" },
  { key: "ai", label: "AI & RAG" },
  { key: "research", label: "Research" },
  { key: "fullstack", label: "Full-Stack" },
] as const;

type FilterKey = (typeof FILTER_TABS)[number]["key"];

const RecentProjects = () => {
  const [expanded, setExpanded] = useState(false);
  const [filter, setFilter] = useState<FilterKey>("all");

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((item) => item.category === filter);

  const visibleProjects =
    filter === "all" && !expanded
      ? filtered.slice(0, INITIAL_VISIBLE_COUNT)
      : filtered;

  return (
    <section className="py-20 relative z-10" id="projects">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-300 mb-2">
            {`// Selected Systems & Research`}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-100">
            Featured <span className="text-cyan-300">projects &amp; research</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`font-mono text-xs px-3 py-1.5 rounded-md border transition ${
                  active
                    ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-300"
                    : "border-[#1B2230] bg-[#0D1117] text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleProjects.map((item) => (
          <a
            key={item.id}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-[#1B2230] bg-[#0D1117] overflow-hidden flex flex-col justify-between hover:border-cyan-400/45 transition duration-200"
          >
            <div>
              <div className="relative h-52 w-full overflow-hidden bg-[#07090D] border-b border-[#1B2230]">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition duration-300"
                />
                {item.badge && (
                  <span className="absolute top-3 left-3 font-mono text-[11px] font-semibold px-2.5 py-1 rounded bg-[#07090D]/85 border border-emerald-400/30 text-emerald-300 backdrop-blur-md">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="p-6 pb-4">
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  {item.des}
                </p>
              </div>
            </div>

            <div className="px-6 pb-5 pt-2 flex items-center justify-between gap-4">
              <div className="flex items-center">
                {item.iconLists.map((icon, index) => (
                  <div
                    key={index}
                    className="border border-[#1B2230] rounded-full bg-[#07090D] w-9 h-9 flex justify-center items-center"
                    style={{
                      transform: `translateX(-${5 * index}px)`,
                    }}
                  >
                    <img src={icon} alt={`Tech ${index}`} className="p-1.5" />
                  </div>
                ))}
              </div>

              <div className="flex items-center font-mono text-xs text-cyan-300">
                <span>{item.ctaLabel ?? "Check Project"}</span>
                <FaLocationArrow className="ml-2 text-[11px]" />
              </div>
            </div>
          </a>
        ))}
      </div>

      {filter === "all" && projects.length > INITIAL_VISIBLE_COUNT && (
        <div className="flex justify-center mt-10">
          <MagicButton
            title={
              expanded
                ? "Show Less"
                : `Show All Projects (${projects.length})`
            }
            icon={expanded ? <FaChevronUp /> : <FaChevronDown />}
            position="right"
            handleClick={() => setExpanded((prev) => !prev)}
            otherClasses="!bg-[#0D1117]"
          />
        </div>
      )}
    </section>
  );
};

export default RecentProjects;
