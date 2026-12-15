  export const navItems = [
    { name: "About", link: "#about" },
    { name: "Projects", link: "#projects" },
    { name: "Experience", link: "#experience" },
    { name: "Contact", link: "#contact" },
  ];
  
  export const gridItems = [
    {
      id: 1,
      title: "Engineering production multi-agent LLM systems & cloud-native microservices",
      description: "",
      className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
      imgClassName: "w-full h-full",
      titleClassName: "justify-end",
      img: "/b1.svg",
      spareImg: "",
    },
    {
      id: 2,
      title: "Integrated M.Tech in CSE (Data Science) • SRM University (2021–2026)",
      description: "",
      className: "lg:col-span-2 md:col-span-3 md:row-span-2",
      imgClassName: "",
      titleClassName: "justify-start",
      img: "",
      spareImg: "",
    },
    {
      id: 3,
      title: "My tech stack",
      description: "Production AI & Full-Stack",
      className: "lg:col-span-2 md:col-span-3 md:row-span-2",
      imgClassName: "",
      titleClassName: "justify-center",
      img: "",
      spareImg: "",
    },
    {
      id: 4,
      title: "Published Springer researcher & 2nd Place at Citi Ada Lovelace Hackathon.",
      description: "",
      className: "lg:col-span-2 md:col-span-3 md:row-span-1",
      imgClassName: "",
      titleClassName: "justify-start",
      img: "/grid.svg",
      spareImg: "/b4.svg",
    },
  
    {
      id: 5,
      title: "Built Stock Sense: Multi-Warehouse Inventory & Order Allocation Platform",
      description: "Featured Build",
      className: "md:col-span-3 md:row-span-2",
      imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
      titleClassName: "justify-center md:justify-start lg:justify-center",
      img: "/b5.svg",
      spareImg: "/grid.svg",
    },
    {
      id: 6,
      title: "Do you want to build something together?",
      description: "",
      className: "lg:col-span-2 md:col-span-3 md:row-span-1",
      imgClassName: "",
      titleClassName: "justify-center md:max-w-full max-w-60 text-center",
      img: "",
      spareImg: "",
    },
  ];
  
  export const projects = [
    {
      id: 1,
      title: "Stock Sense: Inventory Management",
      des: "Full-stack multi-warehouse inventory platform (FastAPI, PostgreSQL, React 19, TypeScript) with a 7-table schema and Dijkstra/subset-search fulfillment routing.",
      img: "/stocksense.png",
      iconLists: ["/py.png", "/re.svg", "/ts.svg", "/tail.svg"],
      link: "https://prod-inventory-management.vercel.app",
      badge: "Featured Build",
      ctaLabel: "Check Live Site",
      category: "fullstack",
    },
    {
      id: 2,
      title: "SuperStore Assistant (VSA Corp)",
      des: "4-tier enterprise conversational AI for retail & bakery store operations built with Nginx, Node.js (Fastify 5 + Prisma 6), Python (FastAPI + LangGraph), and PostgreSQL pgvector.",
      img: "/superstore-ai.jpg",
      iconLists: ["/py.png", "/ts.svg", "/dock.svg"],
      link: "https://github.com/Abhaysint/SuperStoreAssistantChat",
      badge: "Multi-Agent AI",
      ctaLabel: "Check Project",
      category: "ai",
    },
    {
      id: 3,
      title: "Production RAG Benchmark",
      des: "Benchmarking suite evaluating production RAG pipelines across vector retrieval accuracy, embedding quality, reranking strategies, and end-to-end inference latency.",
      img: "/rag-benchmark.jpg",
      iconLists: ["/py.png", "/tf.png"],
      link: "https://github.com/Abhaysint/production-rag-benchmark",
      badge: "RAG & Eval",
      ctaLabel: "Check Project",
      category: "ai",
    },
    {
      id: 4,
      title: "Multimodal Agricultural Sensing (Springer)",
      des: "Published in Data Science and Applications (ICDSA 2025, LNNS vol. 1723, Springer 2026). Dual-sensor Transformer fusion (82% accuracy under 50% noise) & Perceiver IO on Raspberry Pi 4 via TorchScript (3.08 ms latency).",
      img: "/P1.webp",
      iconLists: ["/py.png", "/tf.png"],
      link: "https://doi.org/10.1007/978-3-032-10783-1_19",
      badge: "Research Paper",
      ctaLabel: "Read Paper (DOI)",
      category: "research",
    },
    {
      id: 5,
      title: "AI-Powered Personal Finance App",
      des: "Citi Bank Ada Lovelace Hackathon (2nd Place). Full-stack finance app (Next.js, Appwrite, shadcn/ui) with XGBoost recommendations, live Plaid API ingestion, and D3.js/Chart.js visualizations.",
      img: "/P3.jpg",
      iconLists: ["/next.png", "/appw.png", "/PLAID.png", "/shadCN.png"],
      link: "https://github.com/Abhaysint/BankingFull",
      badge: "Hackathon 2nd Place",
      ctaLabel: "Check Project",
      category: "fullstack",
    },
    {
      id: 6,
      title: "SkillSync - Teammate Finder WebApp",
      des: "Full-stack collaboration platform matching hackathon teammates by technical skills and project requirements using Next.js, Convex, and shadcn/ui.",
      img: "/P4.png",
      iconLists: ["/next.png", "/convex.png", "/shadCN.png"],
      link: "https://github.com/Abhaysint/skillsync",
      badge: "Full-Stack",
      ctaLabel: "Check Project",
      category: "fullstack",
    },
    {
      id: 7,
      title: "Leaf Chart for Papaya Plant",
      des: "Developed an app to predict nitrogen levels based on leaf color using KNN and a custom dataset, enhancing agricultural decision-making.",
      img: "/P1.webp",
      iconLists: ["/py.png", "/tf.png", "/flutter.png"],
      link: "https://github.com/Abhaysint/Leaf_Chart_Papaya_Plant",
      badge: "ML & Mobile",
      ctaLabel: "Check Project",
      category: "research",
    },
    {
      id: 8,
      title: "Infant Monitoring App",
      des: "Created an app for parents to track child health with automated growth charts and integrated chat for doctor communication.",
      img: "/P2.webp",
      iconLists: ["/flutter.png", "/firebase.png", "/flCHART.svg"],
      link: "https://github.com/Abhaysint/Infant_physioTherapy",
      badge: "Mobile App",
      ctaLabel: "Check Project",
      category: "fullstack",
    },
  ];
  
  export const testimonials = [
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Michael Johnson",
      title: "Director of AlphaStream Technologies",
    },
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Michael Johnson",
      title: "Director of AlphaStream Technologies",
    },
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Michael Johnson",
      title: "Director of AlphaStream Technologies",
    },
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Michael Johnson",
      title: "Director of AlphaStream Technologies",
    },
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Michael Johnson",
      title: "Director of AlphaStream Technologies",
    },
  ];
  
  export const companies = [
    {
      id: 1,
      name: "cloudinary",
      img: "/cloud.svg",
      nameImg: "/cloudName.svg",
    },
    {
      id: 2,
      name: "appwrite",
      img: "/app.svg",
      nameImg: "/appName.svg",
    },
    {
      id: 3,
      name: "HOSTINGER",
      img: "/host.svg",
      nameImg: "/hostName.svg",
    },
    {
      id: 4,
      name: "stream",
      img: "/s.svg",
      nameImg: "/streamName.svg",
    },
    {
      id: 5,
      name: "docker.",
      img: "/dock.svg",
      nameImg: "/dockerName.svg",
    },
  ];
  
  export const workExperience = [
    {
      id: 1,
      title: "Software Engineer Intern — SAP Labs (AI & RAG)",
      desc: "08/2025 – 06/2026 • Built a 3-tier enterprise retail conversational assistant (Python, FastAPI, LangChain, LangGraph) with 7+ ReAct agents, 3072-D HANA Cloud Vector RAG, and 10× latency reduction (sub-300ms fast-paths, <100ms LRU/TTL caching).",
      className: "md:col-span-2",
      thumbnail: "/exp1.svg",
    },
    {
      id: 2,
      title: "Software Engineer Intern — SAP Labs (Supply-Chain & CAP)",
      desc: "08/2025 – 06/2026 • Engineered a 5-stage deterministic BOM allocation engine in TypeScript & SAP CAP (Node.js) with SAP AI Core orchestration, S/4HANA OData V2/V4 sync, Fiori Elements, and React 19 + Vite MTA apps on Cloud Foundry.",
      className: "md:col-span-2",
      thumbnail: "/exp2.svg",
    },
    {
      id: 3,
      title: "Published Researcher — Springer ICDSA 2025",
      desc: "09/2024 – 11/2024 • Co-authored multimodal Transformer fusion research (LNNS vol. 1723, Springer 2026), achieving 82% accuracy under 50% sensor noise and deploying Perceiver IO to Raspberry Pi 4 via TorchScript (92% less memory, 3.08 ms latency).",
      className: "md:col-span-2",
      thumbnail: "/exp3.svg",
    },
    {
      id: 4,
      title: "Citi Bank Ada Lovelace Hackathon — 2nd Place",
      desc: "10/2024 • Built an AI-powered personal finance platform (Next.js, Appwrite, shadcn/ui) with an XGBoost recommendation engine, live Plaid API ingestion, and interactive D3.js/Chart.js visualizations.",
      className: "md:col-span-2",
      thumbnail: "/exp4.svg",
    },
  ];
  
  export const socialMedia = [
    {
      id: 1,
      img: "/git.svg",
      link: "https://github.com/Abhaysint/",
      name: "GitHub",
    },
    {
      id: 2,
      img: "/twit.svg",
      link: "https://x.com/AbhayShaji4",
      name: "Twitter",
    },
    {
      id: 3,
      img: "/link.svg",
      link: "https://www.linkedin.com/in/abhaysint",
      name: "LinkedIn",
    },
  ];
  