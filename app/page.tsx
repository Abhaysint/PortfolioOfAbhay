"use client";

import { navItems } from "@/data";

import Hero from "@/components/Hero";
import DeveloperOS from "@/components/DeveloperOS";
import Footer from "@/components/Footer";
import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import RecentProjects from "@/components/RecentProjects";
import { FloatingNav } from "@/components/ui/FloatingNav";

const Home = () => {
  return (
    <main
      className="relative bg-[#07090D] flex justify-center items-center flex-col mx-auto sm:px-10 px-5 overflow-clip"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(34, 211, 238, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.03) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        <Hero />
        <DeveloperOS />
        <RecentProjects />
        <Experience />
        <Approach />
        <Footer />
      </div>
    </main>
  );
};

export default Home;