"use client";

import React, { useEffect, useRef, useState } from "react";
import { IoCopyOutline } from "react-icons/io5";
import animationData from "@/data/confetti.json";
import MagicButton from "./ui/MagicButton";

type DocKey = "readme" | "sap" | "skills" | "paper";

const DOCS: Record<
  DocKey,
  { filename: string; language: string; body: string }
> = {
  readme: {
    filename: "README.md",
    language: "markdown",
    body: `# Abhay Valiyaparambil
Software Engineer • Multi-Agent AI & Cloud-Native Systems

• 10 months enterprise internship @ SAP Labs, Gurgaon (08/2025 – 06/2026)
• Cut multi-agent AI latency by 10× (sub-300ms fast-paths, <100ms LRU/TTL cache)
• Published Researcher @ Springer ICDSA 2025 (LNNS Vol. 1723, pp. 249–259)
• 2nd Place Winner @ Citi Bank Ada Lovelace Hackathon (10/2024)
• Integrated M.Tech CSE (Data Science) @ SRM University (2021 – 2026)`,
  },
  sap: {
    filename: "experience/sap-labs.ts",
    language: "typescript",
    body: `export const sapLabsInternship = {
  role: "Software Engineer Intern",
  location: "SAP Labs, Gurgaon, India",
  duration: "08/2025 – 06/2026",
  systems: [
    "3-tier retail conversational AI (Python, FastAPI, LangChain, LangGraph)",
    "Meta-Supervisor orchestrating 7+ ReAct agents & 10+ REST/OData tools",
    "Dual-layer memory & 3072-D vector RAG on SAP HANA Cloud",
    "5-stage deterministic BOM allocation engine in TypeScript & SAP CAP",
    "S/4HANA OData V2/V4 sync, Fiori Elements, React 19 + Vite MTA (XSUAA OAuth2)"
  ],
};`,
  },
  skills: {
    filename: "skills/stack.json",
    language: "json",
    body: `{
  "languages": ["Python", "TypeScript", "JavaScript", "Java", "SQL", "CDS"],
  "ai_ml": ["PyTorch", "TorchScript", "XGBoost", "LangChain", "LangGraph", "RAG", "Perceiver IO", "SAP AI Core"],
  "backend": ["FastAPI", "Node.js", "SAP CAP", "OData V2/V4", "Pydantic", "SSE"],
  "databases": ["SAP HANA Cloud (Vector Engine)", "PostgreSQL", "MySQL", "SQLite", "LRU Caching"],
  "frontend": ["React 19", "Next.js", "SAP UI5 / Fiori", "TanStack Query", "Tailwind CSS", "D3.js"],
  "cloud": ["SAP BTP", "Cloud Foundry", "MTA", "XSUAA (OAuth2/JWT)", "AWS", "Docker", "CI/CD"]
}`,
  },
  paper: {
    filename: "research/springer-2025.bib",
    language: "bibtex",
    body: `@inproceedings{valiyaparambil2026multimodal,
  title     = {Evaluating Multimodal Fusion Strategies for Resilient Agricultural Sensing Systems},
  booktitle = {Data Science and Applications: Proceedings of ICDSA 2025, Vol. 3},
  series    = {LNNS},
  volume    = {1723},
  pages     = {249--259},
  publisher = {Springer},
  year      = {2026},
  doi       = {10.1007/978-3-032-10783-1_19},
  edge      = {Perceiver IO via TorchScript on RPi 4: 92% less memory, 3.08ms @ 20.2 MFLOPS}
}`,
  },
};

const ConfettiLottie = ({ active }: { active: boolean }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || !containerRef.current) return;
    let cancelled = false;
    let animation: { destroy: () => void } | null = null;

    import("lottie-web").then((lottie) => {
      if (cancelled || !containerRef.current) return;
      animation = lottie.default.loadAnimation({
        container: containerRef.current,
        renderer: "svg",
        loop: true,
        autoplay: true,
        animationData,
        rendererSettings: {
          preserveAspectRatio: "xMidYMid slice",
        },
      });
    });

    return () => {
      cancelled = true;
      animation?.destroy();
    };
  }, [active]);

  return <div ref={containerRef} style={{ height: 180, width: 320 }} />;
};

const DeveloperOS = () => {
  const [activeDoc, setActiveDoc] = useState<DocKey>("readme");
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCommand = (raw: string) => {
    const q = raw.trim().toLowerCase();
    if (q.includes("sap") || q.includes("exp")) setActiveDoc("sap");
    else if (q.includes("skill") || q.includes("stack")) setActiveDoc("skills");
    else if (q.includes("paper") || q.includes("springer") || q.includes("research"))
      setActiveDoc("paper");
    else setActiveDoc("readme");
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText("abhayshaji7@gmail.com")?.catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="about" className="py-16 relative z-10">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h2 className="font-mono text-sm uppercase tracking-widest text-cyan-300">
          {`// Developer OS • Interactive Profile`}
        </h2>
        <span className="font-mono text-xs text-slate-500">
          Click a file or type a command (sap, skills, paper, readme)
        </span>
      </div>

      <div className="rounded-xl border border-[#1B2230] bg-[#0D1117] overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#090C12] border-b border-[#1B2230] font-mono text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-slate-300">abhay-valiyaparambil — workspace</span>
          </div>
          <span className="hidden sm:inline text-cyan-300/80">
            {DOCS[activeDoc].language}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <aside className="md:col-span-4 lg:col-span-3 border-b md:border-b-0 md:border-r border-[#1B2230] bg-[#0A0D13] p-4 flex flex-col justify-between gap-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-3">
                Explorer
              </div>
              <div className="flex flex-row md:flex-col gap-1.5 overflow-x-auto pb-1 md:pb-0">
                {(Object.keys(DOCS) as DocKey[]).map((key) => {
                  const isActive = activeDoc === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveDoc(key)}
                      className={`text-left font-mono text-xs px-3 py-2 rounded-md whitespace-nowrap transition ${
                        isActive
                          ? "bg-cyan-400/10 text-cyan-300 border border-cyan-400/30"
                          : "text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent"
                      }`}
                    >
                      {DOCS[key].filename}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative pt-2 border-t border-[#1B2230]">
              <div
                className={`absolute -top-24 right-0 pointer-events-none ${
                  copied ? "block" : "hidden"
                }`}
              >
                <ConfettiLottie active={copied} />
              </div>
              <MagicButton
                title={copied ? "Email is Copied!" : "Copy my email address"}
                icon={<IoCopyOutline />}
                position="left"
                handleClick={handleCopy}
                otherClasses="!bg-[#0D1117]"
              />
            </div>
          </aside>

          <div className="md:col-span-8 lg:col-span-9 p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 rounded-lg border border-[#1B2230] bg-[#07090D] px-3.5 py-2.5 mb-4 font-mono text-xs">
                <span className="text-emerald-400">abhay@os:~$</span>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCommand(query);
                  }}
                  placeholder="cat experience/sap-labs.ts  (try: sap, skills, paper)"
                  aria-label="Developer OS command input"
                  className="w-full bg-transparent text-slate-200 placeholder:text-slate-500 focus:outline-none"
                />
              </div>

              <pre className="rounded-lg border border-[#1B2230] bg-[#07090D] p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-200 whitespace-pre-wrap overflow-x-auto">
                {DOCS[activeDoc].body}
              </pre>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-2 font-mono text-[11px] text-slate-500 pt-2 border-t border-[#1B2230]">
              <span>branch: main • Next.js 14 + Three.js</span>
              <span>abhayshaji7@gmail.com • +91 9104909364</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperOS;
