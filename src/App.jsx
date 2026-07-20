import React, { useState, useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowUp,
  Radar,
  Cpu,
  Layers,
  Boxes,
  Award,
  Radio,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Gauge,
  Wind,
  PlaneTakeoff,
  CheckCircle2,
  FileText,
  BookOpen,
  BarChart3,
  Factory,
  User,
  Send,
  ChevronDown,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

/* ------------------------------------------------------------------ */
/* Navigation                                                            */
/* ------------------------------------------------------------------ */

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "research", label: "Research" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* Resume data                                                          */
/* ------------------------------------------------------------------ */

const ROLE_TAGS = [
  "Aerospace Engineer",
  "Digital Engineering Specialist",
  "Reverse Engineering Expert",
  "Manufacturing & Analytics",
];

const STATS = [
  { value: 250, suffix: "+", label: "Trainees Led", numeric: true },
  { value: 85, suffix: "%", label: "Peak Core-Length Reduction", numeric: true },
  { value: 5, suffix: "", label: "Professional Certifications", numeric: true },
  { value: null, display: "452.57 km", label: "Peak Simulated Ramjet Range", numeric: false },
];

const EXPERIENCE = [
  {
    id: "rev05",
    rev: "05",
    role: "Design Engineer, Reverse Engineering",
    org: "Research Associate · NIAR, Wichita, KS",
    date: "Jun 2025 — Present",
    bullets: [
      "Execute high-fidelity reverse engineering of aerospace components on the 3DEXPERIENCE platform — Part Design, Wireframe & Surface Design, Assembly, Kinematics, Digital Shape Preparation and Surfacing.",
      "Convert large-scale 3D scan data into high-precision parametric CAD models via manual surfacing in CATIA 3DEXPERIENCE.",
      "Build fully assembled, kinematically functional digital models to support testing and digital twin integration.",
    ],
  },
  {
    id: "rev04",
    rev: "04",
    role: "Training Lead, Digital Twin Training Team",
    org: "Research Associate · NIAR, Wichita, KS",
    date: "Dec 2023 — Jun 2025",
    bullets: [
      "Streamlined scheduling for 250+ trainees using Lean principles, eliminating time-tracking inefficiencies and reaching 100% compliance.",
      "Developed technical skill assessments on Wireframe & Surfacing in 3DEXPERIENCE to identify targeted training needs.",
      "Built attendance and performance dashboards in advanced Excel for senior managers and directors.",
    ],
  },
  {
    id: "rev03",
    rev: "03",
    role: "Robotic Assistant Intern",
    org: "AKERATOS LLC, Wichita, KS",
    date: "Mar 2024 — Jul 2024",
    bullets: [
      "Programmed and operated Kawasaki industrial robots and Universal cobots for client Bulk Conveyor Inc. (BCI), automating manufacturing tasks.",
      "Designed robot workspaces, optimizing placement for workflow efficiency, accessibility and safety.",
      "Applied robot teaching, motion control and process automation to improve operational performance.",
    ],
  },
  {
    id: "rev02",
    rev: "02",
    role: "Computer-Aided Engineering Intern",
    org: "Simulation Lab, Pune, India",
    date: "Dec 2021 — Feb 2022",
    bullets: [
      "Led design and development of wing flap modifications to enhance aerodynamic efficiency.",
      "Ran aerodynamic simulations in ANSYS and CAD tools, validating against engineering and safety benchmarks.",
    ],
  },
  {
    id: "rev01",
    rev: "01",
    role: "Aerospace Engineer Intern",
    org: "ADE, DRDO, Bangalore, India",
    date: "Jul 2021 — Sep 2021",
    bullets: [
      "Contributed to design and optimization of aircraft fuel systems — component geometry, integration and performance verification to aerospace standards.",
      "Ran fluid dynamics simulations in ANSYS and MATLAB to evaluate system performance under varied operating conditions.",
    ],
  },
];

const SKILL_DOMAINS = [
  {
    key: "digital-eng",
    title: "Digital Engineering",
    icon: Boxes,
    items: ["CATIA V5", "3DEXPERIENCE", "Reverse Engineering", "Surface Modeling", "Assembly Design", "Digital Twin Modeling", "Kinematics", "AutoCAD"],
    usedIn: "NIAR reverse-engineering role · Microjet DMFI device design",
  },
  {
    key: "eng-analysis",
    title: "Engineering Analysis",
    icon: Gauge,
    items: ["ANSYS Fluent", "CFD Analysis", "FEA", "MATLAB", "Aerodynamics", "Thermal-Fluid Systems", "Propulsion Systems"],
    usedIn: "ADE & Simulation Lab internships · Turbofan & Ramjet studies",
  },
  {
    key: "programming",
    title: "Programming",
    icon: Cpu,
    items: ["Python", "SQL", "Pandas", "NumPy", "Matplotlib", "VBA", "Excel (Advanced)"],
    usedIn: "Training dashboards · Turbofan Goal Seek optimization",
  },
  {
    key: "manufacturing",
    title: "Manufacturing",
    icon: Factory,
    items: ["Lean Green Belt", "Process Automation", "PLM", "Robotics Automation", "Procurement"],
    usedIn: "AKERATOS robotics internship · NIAR Lean scheduling",
  },
  {
    key: "analytics",
    title: "Analytics",
    icon: BarChart3,
    items: ["Data Visualization", "Supply Chain Analytics", "Performance Dashboards", "Process Optimization"],
    usedIn: "MS Supply Chain Analytics, WSU · NIAR performance reporting",
  },
];

const HONORS = [
  { title: "1st Place, CATIA Hackathon", org: "CATIA Days 2025 — NIAR / Wichita State University" },
  { title: "Award of Excellence", org: "Aeronautical Development Establishment (ADE), DRDO" },
  { title: "Certified 3DEXPERIENCE Mechanical Designer", org: "Dassault Systèmes · Associate" },
  { title: "Lean Green Belt", org: "IISE — Institute of Industrial & Systems Engineers" },
  { title: "CATIA Certifications", org: "Part Design, Wireframe & Surfacing, Assembly, Drafting — NIAR" },
  { title: "CAE Simulation Engineer", org: "Simulation Lab™" },
];

const RESEARCH_ITEMS = [
  {
    icon: FileText,
    kind: "Patent",
    title: "Down Stream Mounting Device (DMFI) for Microjet Holing",
    meta: "Design Application No. 361318-001",
  },
  {
    icon: BookOpen,
    kind: "Publication",
    title: "Experimental Investigation on Free Jet with Microjet Fluidic Injection",
    meta: "Co-author · Experimental Thermal and Fluid Science",
  },
];

const OPEN_TO = [
  "Full-time engineering opportunities",
  "Research collaboration",
  "Digital engineering & CAD-focused projects",
  "Graduate / early-career programs",
];

const WHAT_I_DO = [
  "Reverse engineering & parametric CAD modeling",
  "CFD, FEA & propulsion performance analysis",
  "Manufacturing process improvement (Lean)",
  "Data-driven engineering decision-making",
];

/* ------------------------------------------------------------------ */
/* Hooks                                                                 */
/* ------------------------------------------------------------------ */

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observers = [];
    const opts = { rootMargin: "-40% 0px -55% 0px", threshold: 0 };

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(id);
        });
      }, opts);
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return active;
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
}

function useCountUp(target, trigger, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!trigger || target == null) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setValue(target);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, target, duration]);

  return value;
}

/* ------------------------------------------------------------------ */
/* Global styles                                                        */
/* ------------------------------------------------------------------ */

function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Manrope:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
      .font-display { font-family: 'Space Grotesk', sans-serif; }
      .font-body { font-family: 'Manrope', sans-serif; }
      .font-mono { font-family: 'IBM Plex Mono', monospace; }
      html { scroll-behavior: smooth; }
      ::selection { background: #2f7bff; color: #f8fafc; }

      .eng-grid {
        background-image:
          linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px);
        background-size: 42px 42px;
        animation: gridFloat 40s linear infinite;
      }
      @keyframes gridFloat {
        from { background-position: 0 0, 0 0; }
        to { background-position: 420px 420px, 420px 420px; }
      }

      @keyframes heroReveal {
        from { clip-path: inset(0 100% 0 0); }
        to { clip-path: inset(0 0% 0 0); }
      }
      .hero-reveal { animation: heroReveal 1.1s cubic-bezier(0.22, 1, 0.36, 1) both; }

      .blueprint-line {
        stroke-dasharray: 900;
        stroke-dashoffset: 900;
        transition: stroke-dashoffset 1.8s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .blueprint-line.is-drawn { stroke-dashoffset: 0; }

      .glow-electric {
        box-shadow: 0 0 0 rgba(47,123,255,0);
        transition: box-shadow 0.3s ease, transform 0.3s ease;
      }
      .glow-electric:hover {
        box-shadow: 0 0 28px rgba(47,123,255,0.28);
        transform: translateY(-2px);
      }

      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        *, *::before, *::after {
          animation-duration: 0.001ms !important;
          transition-duration: 0.001ms !important;
        }
      }
    `}</style>
  );
}

function SectionEyebrow({ icon: Icon, label, index }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      {index && <span className="font-mono text-xs text-blue-400">{index}</span>}
      <Icon size={14} className="text-blue-400" />
      <span className="font-mono text-xs uppercase tracking-widest text-slate-500">{label}</span>
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-sm border border-slate-800 bg-slate-900 p-8 sm:p-10 ${className}`}>{children}</div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero 3D — wireframe aircraft resolving from a point cloud             */
/* ------------------------------------------------------------------ */

function HeroModel() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0.5, 5.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    mount.appendChild(renderer.domElement);

    const mat = new THREE.MeshBasicMaterial({ color: 0x5b9bff, wireframe: true, transparent: true, opacity: 0 });
    const plane = new THREE.Group();
    const meshes = [];

    const addMesh = (geometry, x, y, z, rotX, rotY, rotZ) => {
      const m = new THREE.Mesh(geometry, mat);
      m.position.set(x, y, z);
      if (rotX) m.rotation.x = rotX;
      if (rotY) m.rotation.y = rotY;
      if (rotZ) m.rotation.z = rotZ;
      plane.add(m);
      meshes.push(m);
      return m;
    };

    // fuselage: tapered frame rings + longitudinal stringers + a sharp nose cone
    const fuselageLength = 4.0;
    const frameCount = 12;
    const maxRadius = 0.27;
    for (let i = 0; i < frameCount; i++) {
      const t = i / (frameCount - 1);
      const x = -fuselageLength / 2 + t * fuselageLength;
      const taper = Math.sin(t * Math.PI);
      const radius = Math.max(0.022, maxRadius * (0.1 + 0.9 * taper));
      addMesh(new THREE.TorusGeometry(radius, 0.009, 6, 18), x, 0, 0, 0, Math.PI / 2, 0);
    }
    [0, 45, 90, 135, 180, 225, 270, 315].forEach((deg) => {
      const a = (deg * Math.PI) / 180;
      const y = Math.cos(a) * maxRadius * 0.62;
      const z = Math.sin(a) * maxRadius * 0.62;
      addMesh(new THREE.CylinderGeometry(0.006, 0.006, fuselageLength * 0.92, 5), 0, y, z, 0, 0, Math.PI / 2);
    });
    const nose = addMesh(new THREE.ConeGeometry(0.03, 0.42, 8), fuselageLength / 2 + 0.16, 0, 0, 0, 0, -Math.PI / 2);

    // canards: small swept surfaces near the nose
    [1, -1].forEach((side) => {
      addMesh(new THREE.BoxGeometry(0.26, 0.007, 0.02), fuselageLength / 2 - 0.75, 0.03, side * 0.22, 0, 0, 0);
    });

    // delta wings: spar + swept, tapered ribs, mirrored left/right
    const wingSpan = 2.05;
    const rootChord = 1.0;
    const tipChord = 0.16;
    const sweep = 0.85;
    const ribCount = 9;
    [1, -1].forEach((side) => {
      addMesh(new THREE.CylinderGeometry(0.011, 0.011, wingSpan, 6), -0.15, 0, side * (wingSpan / 2 + 0.08), Math.PI / 2, 0, 0);
      for (let i = 0; i < ribCount; i++) {
        const t = i / (ribCount - 1);
        const chord = rootChord + (tipChord - rootChord) * t;
        const sweepOffset = -sweep * t;
        addMesh(new THREE.BoxGeometry(chord, 0.007, 0.014), 0.15 + sweepOffset, 0, side * (0.1 + t * wingSpan), 0, 0, 0);
      }
      // engine nacelle
      addMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.38, 8), -0.35, -0.09, side * wingSpan * 0.32, 0, 0, Math.PI / 2);
    });

    // chin intake
    addMesh(new THREE.BoxGeometry(0.5, 0.09, 0.16), 0.55, -0.18, 0, 0, 0, 0);

    // single swept vertical fin
    const tailX = -fuselageLength / 2 + 0.3;
    for (let i = 0; i < 5; i++) {
      const t = i / 4;
      const chord = 0.42 - 0.26 * t;
      const sweepUp = -0.28 * t;
      addMesh(new THREE.BoxGeometry(chord, 0.007, 0.009), tailX + sweepUp, 0.06 + t * 0.62, 0, 0, 0, 0);
    }
    addMesh(new THREE.CylinderGeometry(0.007, 0.007, 0.62, 6), tailX - 0.14, 0.37, 0, 0, 0, 0);

    // ventral strakes
    [1, -1].forEach((side) => {
      addMesh(new THREE.BoxGeometry(0.22, 0.13, 0.007), tailX + 0.05, -0.2, side * 0.1, 0, 0, 0);
    });

    scene.add(plane);

    const dotCount = 220;
    const dotPositions = new Float32Array(dotCount * 3);
    for (let i = 0; i < dotCount; i++) {
      dotPositions[i * 3] = (Math.random() - 0.5) * 7.2;
      dotPositions[i * 3 + 1] = (Math.random() - 0.5) * 4.6;
      dotPositions[i * 3 + 2] = (Math.random() - 0.5) * 5.4;
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(dotPositions, 3));
    const dotMat = new THREE.PointsMaterial({ color: 0x5b9bff, size: 0.045, transparent: true, opacity: 0.9 });
    const dots = new THREE.Points(dotGeo, dotMat);
    scene.add(dots);

    const disposables = [mat, dotGeo, dotMat, nose.geometry, ...meshes.map((m) => m.geometry)];

    let width = 1;
    let height = 1;
    let mouseX = 0;
    let mouseY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let rafId = null;
    const start = performance.now();

    const resize = () => {
      const rect = mount.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const onMouseMove = (e) => {
      const rect = mount.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const render = () => {
      const elapsed = performance.now() - start;
      const introT = Math.min(1, elapsed / 1800);

      dotMat.opacity = Math.max(0, 0.9 * (1 - introT));
      mat.opacity = introT;

      smoothX += (mouseX - smoothX) * 0.05;
      smoothY += (mouseY - smoothY) * 0.05;

      plane.rotation.y = elapsed * 0.00012 + smoothX * 0.5;
      plane.rotation.x = smoothY * 0.25;
      dots.rotation.y = elapsed * 0.00006;

      renderer.render(scene, camera);
      if (!reduceMotion) rafId = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    mount.addEventListener("mousemove", onMouseMove);

    if (reduceMotion) {
      mat.opacity = 1;
      dotMat.opacity = 0;
      render();
    } else {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener("resize", resize);
      mount.removeEventListener("mousemove", onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" />;
}

/* ------------------------------------------------------------------ */
/* Nav                                                                   */
/* ------------------------------------------------------------------ */

function Nav({ active, sections }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-800" style={{ backgroundColor: "#08111Ecc", backdropFilter: "blur(10px)" }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="font-display text-lg tracking-wide text-slate-100">
          RG<span className="text-blue-400">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {sections.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`px-3 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                active === s.id ? "text-blue-400" : "text-slate-400 hover:text-slate-100"
              }`}
            >
              <span className="mr-1 opacity-60">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </a>
          ))}
        </nav>

        <button
          className="text-slate-300 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-slate-800 md:hidden" style={{ backgroundColor: "#08111E" }}>
          {SECTIONS.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              className="block border-b border-slate-900 px-6 py-3 font-mono text-xs uppercase tracking-widest text-slate-300"
            >
              <span className="mr-2 text-blue-400">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                  */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-slate-800 pt-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-16 md:grid-cols-2">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-blue-400">01 · Introduction</p>
          <h1 className="hero-reveal font-display text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl md:text-6xl">
            Engineering Tomorrow Through Digital Innovation
          </h1>
          <div className="mt-5 flex flex-wrap gap-2">
            {ROLE_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-sm border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-6 max-w-lg text-base text-slate-400">
            Aerospace engineer turning raw 3D scan data into flight-ready CAD geometry, and manufacturing
            bottlenecks into repeatable, data-driven process.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="glow-electric inline-flex items-center gap-2 rounded-sm bg-blue-500 px-5 py-3 font-mono text-xs uppercase tracking-widest text-slate-50"
            >
              View Projects <ArrowUpRight size={14} />
            </a>
            <a
              href="Rishi_Gowda_Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-sm border border-slate-700 px-5 py-3 font-mono text-xs uppercase tracking-widest text-slate-200 transition-colors hover:border-blue-400 hover:text-blue-400"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="relative w-full" style={{ height: "clamp(320px, 44vw, 480px)" }}>
          <HeroModel />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stats strip                                                          */
/* ------------------------------------------------------------------ */

function StatValue({ stat, trigger }) {
  const count = useCountUp(stat.numeric ? stat.value : null, trigger);
  return (
    <p className="font-display text-3xl text-slate-50 sm:text-4xl">
      {stat.numeric ? `${count}${stat.suffix}` : stat.display}
    </p>
  );
}

function StatsStrip() {
  const [ref, visible] = useReveal();
  return (
    <section className="border-b border-slate-800 py-14" style={{ backgroundColor: "#0B1526" }}>
      <div
        ref={ref}
        className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 transition-all duration-700 ease-out sm:grid-cols-4"
        style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(12px)" }}
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <StatValue stat={stat} trigger={visible} />
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                                 */
/* ------------------------------------------------------------------ */

function BlueprintAccent() {
  const [ref, visible] = useReveal();
  return (
    <svg ref={ref} viewBox="0 0 200 200" className="h-40 w-40 text-blue-500 opacity-70">
      <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="1" className={`blueprint-line ${visible ? "is-drawn" : ""}`} />
      <path d="M30 100 H170 M100 30 V170" stroke="currentColor" strokeWidth="1" className={`blueprint-line ${visible ? "is-drawn" : ""}`} />
      <path d="M55 55 L145 145 M145 55 L55 145" stroke="currentColor" strokeWidth="0.6" opacity="0.5" className={`blueprint-line ${visible ? "is-drawn" : ""}`} />
    </svg>
  );
}

function About() {
  const [ref, visible] = useReveal();
  return (
    <section id="about" className="border-b border-slate-800 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionEyebrow icon={User} label="About Me" index="02" />
        <div
          ref={ref}
          className="grid grid-cols-1 gap-12 transition-all duration-700 ease-out md:grid-cols-3"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(12px)" }}
        >
          <div className="md:col-span-2">
            <h2 className="font-display text-3xl text-slate-50">The Engineer Behind the Geometry</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              My path into aerospace started with a fascination for how precisely an aircraft has to be
              engineered before it ever leaves the ground — every surface, every tolerance, every system
              accounted for. That fascination is what pulled me toward digital engineering: the discipline of
              turning physical reality into geometry precise enough to trust.
            </p>
            <p className="mt-4 leading-relaxed text-slate-400">
              Today that means reverse engineering aerospace components at NIAR — converting raw 3D scan data
              into parametric CAD models and digital twins. Alongside that, I'm completing an MS in Supply
              Chain Analytics, because the same precision that goes into a CAD model should go into the
              decisions a manufacturing floor makes every day. I'm drawn to problems where design,
              simulation, and data all have to agree.
            </p>
            <div className="mt-8 flex justify-end md:justify-start">
              <BlueprintAccent />
            </div>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="flex h-48 w-48 items-center justify-center rounded-sm border border-dashed border-slate-700 bg-slate-900">
              <span className="font-display text-4xl text-slate-700">RG</span>
            </div>
            <p className="text-center font-mono text-xs text-slate-600">Portrait placeholder — swap in your photo</p>

            <div className="w-full rounded-sm border border-slate-800 bg-slate-900 p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-blue-400">Quick Facts</p>
              <Separator className="my-3 bg-slate-800" />
              <dl className="space-y-3 font-mono text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Role</dt>
                  <dd className="text-right text-slate-200">Research Associate, NIAR</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Education</dt>
                  <dd className="text-right text-slate-200">MS Supply Chain Analytics, WSU</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Based in</dt>
                  <dd className="text-right text-slate-200">Wichita, Kansas</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Experience — accordion timeline                                      */
/* ------------------------------------------------------------------ */

function Experience() {
  const [openId, setOpenId] = useState(EXPERIENCE[0].id);

  return (
    <section id="experience" className="border-b border-slate-800 py-20" style={{ backgroundColor: "#0B1526" }}>
      <div className="mx-auto max-w-6xl px-6">
        <SectionEyebrow icon={Layers} label="Experience" index="03" />
        <h2 className="font-display text-3xl text-slate-50">Real Experience, Real Impact</h2>
        <p className="mt-3 max-w-xl text-sm text-slate-400">
          A track record across aerospace research, digital engineering, and manufacturing automation.
        </p>

        <div className="mt-8 space-y-3">
          {EXPERIENCE.map((role) => {
            const isOpen = openId === role.id;
            return (
              <div key={role.id} className="rounded-sm border border-slate-800 bg-slate-900 px-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : role.id)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-wrap items-center justify-between gap-2 py-4 text-left"
                >
                  <span className="font-display text-base text-slate-100">
                    <span className="mr-2 font-mono text-xs text-blue-400">{role.rev}</span>
                    {role.role}
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-slate-500">{role.date}</span>
                    <ChevronDown
                      size={16}
                      className="text-slate-500 transition-transform duration-300"
                      style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                    />
                  </span>
                </button>

                <div
                  style={{
                    display: "grid",
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    transition: "grid-template-rows 0.3s ease",
                  }}
                >
                  <div style={{ overflow: "hidden" }}>
                    <div className="pb-5">
                      <p className="mb-3 font-mono text-xs text-slate-500">{role.org}</p>
                      <ul className="space-y-2">
                        {role.bullets.map((b, i) => (
                          <li key={i} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                            <span className="mt-1 text-blue-400">—</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Projects — deep dives for the two flagship studies, cards for others */
/* ------------------------------------------------------------------ */

function DiagramFrame({ children, caption }) {
  return (
    <div className="mb-6 overflow-hidden rounded-sm border border-slate-800 bg-slate-950">
      <svg viewBox="0 0 400 180" className="h-40 w-full">
        {children}
      </svg>
      <p className="border-t border-slate-800 px-3 py-1.5 font-mono text-xs text-slate-600">{caption}</p>
    </div>
  );
}

function TurbofanDiagram() {
  return (
    <DiagramFrame caption="Schematic — bypass turbofan cross-section (illustrative)">
      <g stroke="#5B9BFF" strokeWidth="1.5" fill="none">
        <ellipse cx="200" cy="90" rx="150" ry="55" opacity="0.55" />
        <ellipse cx="200" cy="90" rx="95" ry="35" opacity="0.85" />
        <ellipse cx="200" cy="90" rx="40" ry="16" />
        <line x1="50" y1="90" x2="350" y2="90" strokeDasharray="4 4" opacity="0.4" />
        {[-24, -12, 0, 12, 24].map((dy) => (
          <line key={dy} x1="185" y1={90 + dy} x2="215" y2={90 + dy} opacity="0.6" />
        ))}
      </g>
      <text x="200" y="150" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="IBM Plex Mono, monospace">
        FAN · CORE · BYPASS DUCT
      </text>
    </DiagramFrame>
  );
}

function RamjetDiagram() {
  return (
    <DiagramFrame caption="Schematic — ramjet intake / combustion / nozzle profile (illustrative)">
      <g stroke="#5B9BFF" strokeWidth="1.5" fill="none">
        <path d="M40 90 L140 60 L260 60 L340 90 L260 120 L140 120 Z" />
        <path d="M140 60 L180 90 L140 120" opacity="0.6" />
        <path d="M260 60 L300 90 L260 120" opacity="0.6" />
        <line x1="10" y1="90" x2="40" y2="90" markerEnd="url(#arrow)" />
      </g>
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#5B9BFF" />
        </marker>
      </defs>
      <text x="200" y="150" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="IBM Plex Mono, monospace">
        INTAKE · COMBUSTION · NOZZLE
      </text>
    </DiagramFrame>
  );
}

function MicrojetDiagram() {
  return (
    <DiagramFrame caption="Schematic — microjet fluidic injection nozzle (illustrative)">
      <g stroke="#5B9BFF" strokeWidth="1.5" fill="none">
        <path d="M40 70 L220 80 L340 90 L220 100 L40 110 Z" opacity="0.8" />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={150 + i * 40} y1={60 - i * 4} x2={150 + i * 40} y2={80 - i * 4} opacity="0.7" />
        ))}
        <line x1="340" y1="90" x2="380" y2="90" strokeDasharray="3 3" opacity="0.5" />
      </g>
      <text x="200" y="150" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="IBM Plex Mono, monospace">
        CORE FLOW · MICROJET PORTS
      </text>
    </DiagramFrame>
  );
}

function AircraftDiagram() {
  return (
    <DiagramFrame caption="Schematic — airframe silhouette (illustrative)">
      <g stroke="#5B9BFF" strokeWidth="1.5" fill="none">
        <path d="M60 90 L300 90 L340 90 L320 82 L300 90 L320 98 Z" />
        <path d="M150 90 L200 40 L215 40 L190 90" opacity="0.85" />
        <path d="M150 90 L200 140 L215 140 L190 90" opacity="0.85" />
        <path d="M270 90 L295 70 L300 70 L285 90" opacity="0.6" />
      </g>
      <text x="200" y="150" textAnchor="middle" fill="#64748B" fontSize="11" fontFamily="IBM Plex Mono, monospace">
        FUSELAGE · WING · EMPENNAGE
      </text>
    </DiagramFrame>
  );
}

function TurbofanDeepDive() {
  const [tab, setTab] = useState("overview");
  const tabs = ["overview", "configuration", "results"];
  return (
    <Card>
      <TurbofanDiagram />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">Featured Study 01</span>
          <h3 className="mt-2 font-display text-2xl text-slate-50">Turbofan Engine Performance Optimization</h3>
        </div>
        <Gauge size={22} className="text-blue-400" />
      </div>

      <Tabs value={tab} onValueChange={setTab} className="mt-6">
        <TabsList className="flex flex-wrap gap-2 bg-transparent p-0">
          {tabs.map((t) => (
            <TabsTrigger
              key={t}
              value={t}
              className={`rounded-sm border px-4 py-2 font-mono text-xs capitalize transition-colors ${
                tab === t ? "border-blue-400 bg-slate-950 text-blue-400" : "border-slate-800 bg-slate-950 text-slate-400"
              }`}
            >
              {t}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="mt-5 text-sm leading-relaxed text-slate-300">
          <p>
            <span className="font-medium text-slate-100">Problem:</span> minimize thrust-specific fuel
            consumption (TSFC) while maintaining high thrust efficiency across a range of turbofan
            configurations.
          </p>
          <p className="mt-3">
            <span className="font-medium text-slate-100">Approach:</span> applied thermodynamic cycle
            analysis combined with Goal Seek optimization to explore the design space and identify the
            configuration with the strongest efficiency trade-off.
          </p>
        </TabsContent>

        <TabsContent value="configuration" className="mt-5">
          <div className="grid grid-cols-2 gap-4 font-mono text-sm">
            <div className="rounded-sm border border-slate-800 bg-slate-950 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-500">Bypass Ratio (β)</p>
              <p className="mt-1 text-xl text-slate-50">6</p>
            </div>
            <div className="rounded-sm border border-slate-800 bg-slate-950 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-500">Pressure Ratio (Prc)</p>
              <p className="mt-1 text-xl text-slate-50">80</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="results" className="mt-5 text-sm leading-relaxed text-slate-300">
          At β = 6 and Prc = 80, the configuration achieved the lowest TSFC alongside high thrust efficiency —
          the strongest balance point identified across the modeled design space, using data visualization to
          compare trade-offs between configurations.
        </TabsContent>
      </Tabs>
    </Card>
  );
}

function RamjetDeepDive() {
  const [tab, setTab] = useState("overview");
  const tabs = ["overview", "configuration", "results"];
  return (
    <Card>
      <RamjetDiagram />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">Featured Study 02</span>
          <h3 className="mt-2 font-display text-2xl text-slate-50">Ramjet Performance vs. Altitude &amp; Turning Angle</h3>
        </div>
        <Wind size={22} className="text-blue-400" />
      </div>

      <Tabs value={tab} onValueChange={setTab} className="mt-6">
        <TabsList className="flex flex-wrap gap-2 bg-transparent p-0">
          {tabs.map((t) => (
            <TabsTrigger
              key={t}
              value={t}
              className={`rounded-sm border px-4 py-2 font-mono text-xs capitalize transition-colors ${
                tab === t ? "border-blue-400 bg-slate-950 text-blue-400" : "border-slate-800 bg-slate-950 text-slate-400"
              }`}
            >
              {t}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="mt-5 text-sm leading-relaxed text-slate-300">
          <p>
            <span className="font-medium text-slate-100">Problem:</span> determine the operating conditions
            that maximize ramjet range across a wide altitude and turning-angle envelope.
          </p>
          <p className="mt-3">
            <span className="font-medium text-slate-100">Approach:</span> simulated performance across
            altitudes of 0–15 km and a sweep of turning angles, examining how exit velocity, thrust, fuel
            mass flow rate, and TSFC shift with each variable.
          </p>
        </TabsContent>

        <TabsContent value="configuration" className="mt-5">
          <div className="grid grid-cols-2 gap-4 font-mono text-sm">
            <div className="rounded-sm border border-slate-800 bg-slate-950 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-500">Altitude Range</p>
              <p className="mt-1 text-xl text-slate-50">0 – 15 km</p>
            </div>
            <div className="rounded-sm border border-slate-800 bg-slate-950 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-500">Optimal Turning Angle</p>
              <p className="mt-1 text-xl text-slate-50">17°</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="results" className="mt-5 text-sm leading-relaxed text-slate-300">
          Peak range of <span className="font-medium text-slate-100">452.57 km</span> at θ = 17°, h = 15 km.
          Thrust decreased with altitude, while TSFC improved at higher altitudes and turning angles —
          establishing a clear efficiency envelope for the operating range studied.
        </TabsContent>
      </Tabs>
    </Card>
  );
}

function ProjectCard({ icon: Icon, date, title, problem, approach, result, note, diagram }) {
  return (
    <Card>
      {diagram}
      <div className="flex items-center justify-between">
        <Icon size={20} className="text-blue-400" />
        <span className="font-mono text-xs text-slate-500">{date}</span>
      </div>
      <h3 className="mt-3 font-display text-xl text-slate-50">{title}</h3>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
        <p>
          <span className="font-medium text-slate-100">Problem:</span> {problem}
        </p>
        <p>
          <span className="font-medium text-slate-100">Approach:</span> {approach}
        </p>
        <p>
          <span className="font-medium text-slate-100">Result:</span> {result}
        </p>
        {note && <p className="text-xs text-slate-500">{note}</p>}
      </div>
    </Card>
  );
}

function Projects() {
  return (
    <section id="projects" className="border-b border-slate-800 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionEyebrow icon={Boxes} label="Project Portfolio" index="04" />
        <h2 className="font-display text-3xl text-slate-50">Case Studies</h2>
        <p className="mt-3 max-w-xl text-sm text-slate-400">
          Two flagship propulsion studies, explored in full — plus the rest of the project log below.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <TurbofanDeepDive />
          <RamjetDeepDive />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ProjectCard
            icon={Radar}
            date="Jan 2022"
            title="Free Jet with Microjet Fluidic Injection"
            problem="reduce potential core length and improve mixing in subsonic free jets."
            approach="combined experimental and CFD study; designed a 3-axis adjustable DMFI device and convergent nozzle in CATIA V5 for a low-speed jet facility."
            result="up to 85% reduction in core length, achieved by optimizing microjet angle, position, and injection pressure."
            diagram={<MicrojetDiagram />}
          />
          <ProjectCard
            icon={PlaneTakeoff}
            date="Jul 2021"
            title="Primary Aircraft Design Project"
            problem="design a fighter aircraft applying the full stack of aerodynamic, structural, and propulsion calculations."
            approach="led the initiative under faculty guidance, developing and fabricating a detailed 3D aircraft model."
            result="assessed aerodynamic efficiency, stability, and performance through the model."
            note="Physical flight testing was not conducted due to facility constraints."
            diagram={<AircraftDiagram />}
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Skills                                                                */
/* ------------------------------------------------------------------ */

function Skills() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="skills" className="border-b border-slate-800 py-20" style={{ backgroundColor: "#0B1526" }}>
      <div className="mx-auto max-w-6xl px-6">
        <SectionEyebrow icon={Cpu} label="Personal Skill" index="05" />
        <h2 className="font-display text-3xl text-slate-50">Domains of Expertise</h2>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_DOMAINS.map((domain) => {
            const Icon = domain.icon;
            const isHovered = hovered === domain.key;
            return (
              <div
                key={domain.key}
                onMouseEnter={() => setHovered(domain.key)}
                onMouseLeave={() => setHovered(null)}
                className="glow-electric rounded-sm border border-slate-800 bg-slate-900 p-6"
              >
                <Icon size={22} className="text-blue-400" />
                <h3 className="mt-3 font-display text-lg text-slate-50">{domain.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {domain.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-sm border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div
                  className="mt-4 overflow-hidden text-xs text-slate-500 transition-all duration-300"
                  style={{ maxHeight: isHovered ? "60px" : "0px", opacity: isHovered ? 1 : 0 }}
                >
                  <Separator className="mb-2 bg-slate-800" />
                  <span className="font-mono uppercase tracking-widest text-blue-400">Used in — </span>
                  {domain.usedIn}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Research                                                              */
/* ------------------------------------------------------------------ */

function Research() {
  return (
    <section id="research" className="border-b border-slate-800 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionEyebrow icon={BookOpen} label="Research" index="06" />
        <h2 className="font-display text-3xl text-slate-50">Publications &amp; Patents</h2>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {RESEARCH_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glow-electric rounded-sm border border-slate-800 bg-slate-900 p-6">
                <div className="flex items-center gap-2">
                  <Icon size={18} className="text-blue-400" />
                  <span className="font-mono text-xs uppercase tracking-widest text-blue-400">{item.kind}</span>
                </div>
                <h3 className="mt-3 font-display text-lg text-slate-50">{item.title}</h3>
                <p className="mt-2 font-mono text-xs text-slate-500">{item.meta}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Awards                                                                */
/* ------------------------------------------------------------------ */

function Awards() {
  return (
    <section id="awards" className="border-b border-slate-800 py-20" style={{ backgroundColor: "#0B1526" }}>
      <div className="mx-auto max-w-6xl px-6">
        <SectionEyebrow icon={Award} label="Awards & Certifications" index="07" />
        <h2 className="font-display text-3xl text-slate-50">Recognition</h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HONORS.map((h) => (
            <div key={h.title} className="glow-electric flex items-start gap-3 rounded-sm border border-slate-800 bg-slate-900 p-5">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-blue-400" />
              <div>
                <h4 className="text-sm font-medium text-slate-100">{h.title}</h4>
                <p className="mt-1 font-mono text-xs text-slate-500">{h.org}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                               */
/* ------------------------------------------------------------------ */

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:gowdarishi27@gmail.com?subject=${subject}&body=${body}`;
    },
    [name, email, message]
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-slate-500">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded-sm border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-blue-400"
        />
      </div>
      <div>
        <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-slate-500">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-sm border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-blue-400"
        />
      </div>
      <div>
        <label className="mb-1 block font-mono text-xs uppercase tracking-widest text-slate-500">Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={4}
          className="w-full rounded-sm border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-blue-400"
        />
      </div>
      <button
        type="submit"
        className="glow-electric inline-flex items-center gap-2 rounded-sm bg-blue-500 px-5 py-3 font-mono text-xs uppercase tracking-widest text-slate-50"
      >
        Send Message <Send size={14} />
      </button>
      <p className="font-mono text-xs text-slate-600">Opens your email client — this form has no backend server.</p>
    </form>
  );
}

function ChecklistPanel({ title, items }) {
  return (
    <div className="rounded-sm border border-slate-800 bg-slate-900 p-6">
      <p className="font-mono text-xs uppercase tracking-widest text-blue-400">{title}</p>
      <Separator className="my-3 bg-slate-800" />
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm text-slate-300">
            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-blue-400" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionEyebrow icon={Radio} label="Contact" index="08" />
        <h2 className="font-display text-3xl text-slate-50">Let's Connect</h2>
        <p className="mt-4 max-w-xl text-slate-400">
          Open to conversations on aerospace digital engineering, reverse engineering, and manufacturing
          analytics roles. Reach out any time.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Card>
            <ContactForm />
          </Card>

          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-slate-800 bg-slate-800 sm:grid-cols-2">
              <a href="mailto:gowdarishi27@gmail.com" className="flex items-center gap-3 bg-slate-900 p-5 transition-colors hover:bg-slate-800">
                <Mail size={18} className="text-blue-400" />
                <span>
                  <span className="block font-mono text-xs uppercase tracking-widest text-slate-500">Email</span>
                  <span className="block text-sm text-slate-100">gowdarishi27@gmail.com</span>
                </span>
              </a>
              <a href="tel:+13162261180" className="flex items-center gap-3 bg-slate-900 p-5 transition-colors hover:bg-slate-800">
                <Phone size={18} className="text-blue-400" />
                <span>
                  <span className="block font-mono text-xs uppercase tracking-widest text-slate-500">Phone</span>
                  <span className="block text-sm text-slate-100">+1 (316) 226-1180</span>
                </span>
              </a>
              <div className="flex items-center gap-3 bg-slate-900 p-5">
                <MapPin size={18} className="text-blue-400" />
                <span>
                  <span className="block font-mono text-xs uppercase tracking-widest text-slate-500">Location</span>
                  <span className="block text-sm text-slate-100">Wichita, Kansas, USA</span>
                </span>
              </div>
              <a
                href="https://www.linkedin.com/in/rishiprofile/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-slate-900 p-5 transition-colors hover:bg-slate-800"
              >
                <Linkedin size={18} className="text-blue-400" />
                <span>
                  <span className="block font-mono text-xs uppercase tracking-widest text-slate-500">LinkedIn</span>
                  <span className="block text-sm text-slate-100">/in/rishiprofile</span>
                </span>
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ChecklistPanel title="I'm Open To" items={OPEN_TO} />
              <ChecklistPanel title="What I Do" items={WHAT_I_DO} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                                */
/* ------------------------------------------------------------------ */

function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-slate-800 py-8" style={{ backgroundColor: "#08111E" }}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6">
        <div>
          <p className="font-display text-sm text-slate-200">Rishi Gowda</p>
          <p className="font-mono text-xs text-slate-600">© 2026 · All rights reserved</p>
        </div>
        <div className="flex items-center gap-4">
          <a href="mailto:gowdarishi27@gmail.com" className="text-slate-400 hover:text-blue-400">
            <Mail size={16} />
          </a>
          <a href="https://www.linkedin.com/in/rishiprofile/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400">
            <Linkedin size={16} />
          </a>
          <a
            href="Rishi_Gowda_Resume.pdf"
            download
            className="rounded-sm border border-slate-700 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-slate-300 hover:border-blue-400 hover:text-blue-400"
          >
            Resume
          </a>
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="rounded-sm border border-slate-700 p-1.5 text-slate-300 hover:border-blue-400 hover:text-blue-400"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Root                                                                  */
/* ------------------------------------------------------------------ */

export default function PortfolioSite() {
  const activeSection = useActiveSection(SECTIONS.map((s) => s.id));

  return (
    <div className="eng-grid font-body text-slate-200" style={{ backgroundColor: "#08111E", minHeight: "100vh" }}>
      <GlobalStyles />
      <Nav active={activeSection} sections={SECTIONS} />
      <main>
        <Hero />
        <StatsStrip />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
