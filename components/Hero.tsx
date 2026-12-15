"use client";

import dynamic from "next/dynamic";
import { FaLocationArrow } from "react-icons/fa6";
import MagicButton from "@/components/ui/MagicButton";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const AgentTopologyCanvas = dynamic(() => import("./AgentTopologyCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[270px] sm:h-[310px] rounded-lg bg-[#05070B] border border-[#1B2230] flex items-center justify-center font-mono text-xs text-slate-500">
      Initializing 3D Agent Topology...
    </div>
  ),
});

const TELEMETRY_METRICS = [
  { value: "<100ms", label: "LRU/TTL cached AI path" },
  { value: "3072-D", label: "HANA Cloud Vector RAG" },
  { value: "3.08ms", label: "Perceiver IO on RPi 4" },
  { value: "92%", label: "Edge memory reduction" },
];

const Hero = () => {
  return (
    <section className="pt-28 pb-16 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan-300 mb-5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
            SAP Labs Intern • Springer Author • Citi 2nd Place
          </div>

          <TextGenerateEffect
            words="Engineering Low-Latency Multi-Agent AI & Cloud-Native Systems"
            className="text-left text-[34px] sm:text-5xl lg:text-[52px] leading-[1.08] tracking-tight"
          />

          <p className="text-slate-400 text-base md:text-lg max-w-2xl mt-2 mb-7">
            Hi! I&apos;m <span className="text-slate-100 font-semibold">Abhay Valiyaparambil</span> — Software Engineer building LangGraph agent supervisors, 3072-D vector RAG pipelines on SAP HANA Cloud, and deterministic supply-chain engines.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a href="#projects">
              <MagicButton
                title="Inspect Systems"
                icon={<FaLocationArrow />}
                position="right"
              />
            </a>
            <a
              href="#about"
              className="font-mono text-xs sm:text-sm px-5 py-3.5 rounded-lg border border-[#1B2230] bg-[#0D1117] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 transition"
            >
              open developer_os://
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[#1B2230] bg-[#0D1117]/95 p-4 shadow-2xl">
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-400 mb-3">
              <span>AGENT_TOPOLOGY.3D</span>
              <span className="text-emerald-400">● 10× LATENCY CUT</span>
            </div>
            <AgentTopologyCanvas />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-10">
        {TELEMETRY_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-[#1B2230] bg-[#0D1117]/90 px-5 py-4"
          >
            <div className="font-mono text-2xl font-bold text-cyan-300">
              {metric.value}
            </div>
            <div className="text-xs text-slate-400 mt-1">{metric.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
