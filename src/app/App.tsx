import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Mail, Linkedin, Github } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import profilePhoto from "@/imports/214172039.jpeg";

const SKILLS = {
  "Programming": ["Python", "Java", "Kotlin", "C/C++"],
  "Data & Analytics": ["SQL", "Microsoft Excel", "Data Preprocessing"],
  "Machine Learning": ["Deep Learning", "Computer Vision", "Transfer Learning", "Model Quantization"],
  "Tools & Deployment": ["PyTorch", "TensorFlow", "Keras", "OpenCV", "Flask", "TFLite", "Git", "GitHub"],
  "Other": ["Android Development", "Technical Writing"],
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

/* ── draw-in animation helper ─────────────────────── */
function dp(active: boolean, delay = 0) {
  return {
    initial: { pathLength: 0, opacity: 0 },
    animate: active ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
    transition: {
      pathLength: { duration: 1.5, delay, ease: [0.4, 0, 0.2, 1] },
      opacity: { duration: 0.01, delay },
    },
  } as const;
}

/* ── Doodle: IIT-BHU Institute building + neural nodes ── */
function ResearchDoodle({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 200 210" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {/* Neural network nodes floating above */}
      <motion.circle cx="48" cy="18" r="5" {...dp(active, 0)} />
      <motion.circle cx="100" cy="8" r="5" {...dp(active, 0.06)} />
      <motion.circle cx="152" cy="18" r="5" {...dp(active, 0.12)} />
      <motion.line x1="53" y1="18" x2="95" y2="10" {...dp(active, 0.18)} />
      <motion.line x1="105" y1="10" x2="147" y2="18" {...dp(active, 0.22)} />
      {/* connections to building top */}
      <motion.line x1="48" y1="23" x2="55" y2="72" strokeDasharray="3 3" {...dp(active, 0.26)} />
      <motion.line x1="100" y1="13" x2="100" y2="72" strokeDasharray="3 3" {...dp(active, 0.28)} />
      <motion.line x1="152" y1="23" x2="145" y2="72" strokeDasharray="3 3" {...dp(active, 0.30)} />

      {/* Pediment (triangle) */}
      <motion.path d="M 12,78 L 100,28 L 188,78" {...dp(active, 0.35)} />
      {/* Frieze */}
      <motion.rect x="10" y="78" width="180" height="13" {...dp(active, 0.42)} />
      {/* 6 columns */}
      {[24, 52, 80, 100, 128, 156].map((x, i) => (
        <motion.rect key={x} x={x} y="91" width="9" height="74" {...dp(active, 0.48 + i * 0.04)} />
      ))}
      {/* Stylobate steps */}
      <motion.rect x="6" y="165" width="188" height="11" {...dp(active, 0.72)} />
      <motion.rect x="0" y="176" width="200" height="11" {...dp(active, 0.76)} />
      {/* Central door arch */}
      <motion.path d="M 88,165 L 88,138 Q 100,128 112,138 L 112,165" {...dp(active, 0.80)} />
      {/* Frieze decoration dots */}
      {[30, 60, 90, 120, 150, 170].map((x, i) => (
        <motion.circle key={x} cx={x} cy="84" r="2.5" {...dp(active, 0.85 + i * 0.02)} />
      ))}
    </svg>
  );
}

/* ── Doodle: Chess pieces + board ─────────────────── */
function ChessDoodle({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 200 265" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {/* === King (center) === */}
      <motion.line x1="100" y1="4" x2="100" y2="26" {...dp(active, 0)} />
      <motion.line x1="90" y1="13" x2="110" y2="13" {...dp(active, 0.06)} />
      <motion.circle cx="100" cy="36" r="11" {...dp(active, 0.12)} />
      {/* crown band */}
      <motion.path d="M 87,48 L 87,57 L 113,57 L 113,48" {...dp(active, 0.20)} />
      {/* crown spikes */}
      <motion.path d="M 87,48 L 82,40 M 100,48 L 100,40 M 113,48 L 118,40" {...dp(active, 0.24)} />
      {/* body */}
      <motion.path d="M 83,57 Q 100,52 117,57 L 126,122 Q 100,118 74,122 Z" {...dp(active, 0.30)} />
      {/* bases */}
      <motion.rect x="68" y="122" width="64" height="10" {...dp(active, 0.40)} />
      <motion.rect x="62" y="132" width="76" height="10" {...dp(active, 0.44)} />

      {/* === Left Pawn === */}
      <motion.circle cx="28" cy="78" r="10" {...dp(active, 0.50)} />
      <motion.path d="M 20,90 Q 28,87 36,90 L 40,128 Q 28,125 16,128 Z" {...dp(active, 0.55)} />
      <motion.rect x="12" y="128" width="32" height="8" {...dp(active, 0.60)} />
      <motion.rect x="8" y="136" width="40" height="8" {...dp(active, 0.63)} />

      {/* === Right Pawn === */}
      <motion.circle cx="172" cy="78" r="10" {...dp(active, 0.50)} />
      <motion.path d="M 164,90 Q 172,87 180,90 L 184,128 Q 172,125 160,128 Z" {...dp(active, 0.55)} />
      <motion.rect x="156" y="128" width="32" height="8" {...dp(active, 0.60)} />
      <motion.rect x="152" y="136" width="40" height="8" {...dp(active, 0.63)} />

      {/* === Chess board (partial, bottom) === */}
      {[48, 88, 128].map((x, i) => (
        <motion.rect key={`top-${x}`} x={x} y="185" width="20" height="20" {...dp(active, 0.68 + i * 0.03)} />
      ))}
      {[68, 108, 148].map((x, i) => (
        <motion.rect key={`bot-${x}`} x={x} y="205" width="20" height="20" {...dp(active, 0.78 + i * 0.03)} />
      ))}
      {/* Move indicator dots */}
      <motion.circle cx="20" cy="200" r="3" {...dp(active, 0.88)} />
      <motion.circle cx="38" cy="220" r="3" {...dp(active, 0.90)} />
      <motion.circle cx="178" cy="230" r="3" {...dp(active, 0.92)} />
    </svg>
  );
}

/* ── Doodle: Cattle / cow outline ─────────────────── */
function CattleDoodle({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 220 200" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {/* Body */}
      <motion.ellipse cx="120" cy="108" rx="74" ry="44" {...dp(active, 0)} />
      {/* Head */}
      <motion.ellipse cx="52" cy="78" rx="28" ry="23" {...dp(active, 0.10)} />
      {/* Snout */}
      <motion.ellipse cx="33" cy="89" rx="14" ry="9" {...dp(active, 0.18)} />
      <motion.circle cx="29" cy="89" r="2" {...dp(active, 0.23)} />
      <motion.circle cx="37" cy="89" r="2" {...dp(active, 0.25)} />
      {/* Eye */}
      <motion.circle cx="60" cy="70" r="3" {...dp(active, 0.28)} />
      {/* Ears */}
      <motion.path d="M 30,60 Q 18,46 26,55" {...dp(active, 0.32)} />
      <motion.path d="M 46,56 Q 40,40 50,49" {...dp(active, 0.35)} />
      {/* Horns */}
      <motion.path d="M 34,58 Q 26,43 20,48" {...dp(active, 0.38)} />
      <motion.path d="M 50,54 Q 52,38 46,43" {...dp(active, 0.40)} />
      {/* Neck */}
      <motion.path d="M 72,66 Q 82,73 88,87" {...dp(active, 0.43)} />
      <motion.path d="M 62,94 Q 72,100 78,108" {...dp(active, 0.45)} />
      {/* Legs */}
      <motion.line x1="74" y1="150" x2="69" y2="190" {...dp(active, 0.50)} />
      <motion.line x1="97" y1="152" x2="94" y2="190" {...dp(active, 0.53)} />
      <motion.line x1="143" y1="152" x2="146" y2="190" {...dp(active, 0.56)} />
      <motion.line x1="166" y1="150" x2="171" y2="190" {...dp(active, 0.59)} />
      {/* Hooves */}
      <motion.path d="M 65,188 Q 69,195 73,188" {...dp(active, 0.62)} />
      <motion.path d="M 90,188 Q 94,195 98,188" {...dp(active, 0.63)} />
      <motion.path d="M 142,188 Q 146,195 150,188" {...dp(active, 0.64)} />
      <motion.path d="M 167,188 Q 171,195 175,188" {...dp(active, 0.65)} />
      {/* Tail */}
      <motion.path d="M 193,98 Q 214,83 209,103 Q 207,117 199,111" {...dp(active, 0.68)} />
      {/* Udder */}
      <motion.path d="M 95,150 Q 110,164 126,150" {...dp(active, 0.72)} />
      {/* Spots */}
      <motion.ellipse cx="128" cy="98" rx="15" ry="10" {...dp(active, 0.78)} />
      <motion.ellipse cx="150" cy="116" rx="10" ry="7" {...dp(active, 0.83)} />
      {/* Neural net nodes (EfficientNet nod) */}
      <motion.circle cx="192" cy="52" r="4" {...dp(active, 0.88)} />
      <motion.circle cx="207" cy="36" r="4" {...dp(active, 0.90)} />
      <motion.circle cx="196" cy="22" r="4" {...dp(active, 0.92)} />
      <motion.line x1="194" y1="48" x2="203" y2="40" {...dp(active, 0.93)} />
      <motion.line x1="207" y1="32" x2="199" y2="26" {...dp(active, 0.94)} />
      <motion.path d="M 187,55 Q 178,46 183,40" strokeDasharray="2 3" {...dp(active, 0.96)} />
    </svg>
  );
}

/* ── Doodle: Books + graduation cap ───────────────── */
function EducationDoodle({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 200 220" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {/* Graduation cap board */}
      <motion.path d="M 100,28 L 172,54 L 100,80 L 28,54 Z" {...dp(active, 0)} />
      {/* Cap cylinder */}
      <motion.path d="M 68,54 L 68,84 Q 100,96 132,84 L 132,54" {...dp(active, 0.14)} />
      {/* Tassel line */}
      <motion.line x1="172" y1="54" x2="178" y2="88" {...dp(active, 0.28)} />
      {/* Tassel end */}
      <motion.path d="M 172,88 Q 178,96 184,88 Q 188,102 178,98" {...dp(active, 0.33)} />

      {/* Book 3 — top */}
      <motion.path d="M 28,115 L 170,108 L 172,132 L 30,139 Z" {...dp(active, 0.44)} />
      <motion.line x1="28" y1="115" x2="30" y2="139" {...dp(active, 0.48)} />
      <motion.line x1="40" y1="113" x2="42" y2="137" {...dp(active, 0.50)} />
      <motion.line x1="52" y1="123" x2="162" y2="117" {...dp(active, 0.52)} />
      <motion.line x1="52" y1="129" x2="148" y2="124" {...dp(active, 0.54)} />

      {/* Book 2 — middle */}
      <motion.path d="M 24,139 L 172,132 L 174,156 L 26,163 Z" {...dp(active, 0.58)} />
      <motion.line x1="24" y1="139" x2="26" y2="163" {...dp(active, 0.61)} />
      <motion.line x1="36" y1="137" x2="38" y2="161" {...dp(active, 0.63)} />
      <motion.line x1="50" y1="147" x2="164" y2="141" {...dp(active, 0.65)} />
      <motion.line x1="50" y1="153" x2="150" y2="148" {...dp(active, 0.67)} />

      {/* Book 1 — bottom */}
      <motion.path d="M 20,163 L 174,156 L 176,180 L 22,187 Z" {...dp(active, 0.70)} />
      <motion.line x1="20" y1="163" x2="22" y2="187" {...dp(active, 0.73)} />
      <motion.line x1="32" y1="161" x2="34" y2="185" {...dp(active, 0.75)} />
      <motion.line x1="50" y1="170" x2="166" y2="165" {...dp(active, 0.77)} />
      <motion.line x1="50" y1="176" x2="152" y2="171" {...dp(active, 0.79)} />

      {/* Decorative asterisk */}
      <motion.path d="M 14,98 L 14,108 M 9,103 L 19,103 M 10,99 L 18,107 M 10,107 L 18,99" {...dp(active, 0.88)} />
      <motion.path d="M 187,142 L 187,150 M 183,146 L 191,146" {...dp(active, 0.91)} />
    </svg>
  );
}

/* ── Floating doodle wrapper ──────────────────────── */
function DoodleWrapper({ active, children, side = "right" }: {
  active: boolean;
  children: React.ReactNode;
  side?: "left" | "right";
}) {
  return (
    <motion.div
      className={`absolute ${side === "right" ? "-right-2 md:right-0" : "-left-2 md:left-0"} top-1/2 -translate-y-1/2 w-36 md:w-48 text-primary opacity-[0.1] pointer-events-none hidden sm:block`}
      animate={active ? { y: [0, -9, 0] } : { y: 0 }}
      transition={active ? { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 } : {}}
    >
      {children}
    </motion.div>
  );
}

/* ── Scroll fade helper ────────────────────────────── */
function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        ...fadeUp,
        visible: { ...fadeUp.visible, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════
   Main App
════════════════════════════════════════════════════ */
export default function App() {
  /* refs for doodle triggers */
  const researchRef = useRef(null);
  const chessRef = useRef(null);
  const cattleRef = useRef(null);
  const eduRef = useRef(null);

  const researchInView = useInView(researchRef, { once: true, margin: "-80px 0px" });
  const chessInView = useInView(chessRef, { once: true, margin: "-80px 0px" });
  const cattleInView = useInView(cattleRef, { once: true, margin: "-80px 0px" });
  const eduInView = useInView(eduRef, { once: true, margin: "-80px 0px" });

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'EB Garamond', Georgia, serif" }}>
      <div className="max-w-3xl mx-auto px-8 py-20">

        {/* ── Header ──────────────────────────────── */}
        <motion.header className="mb-16" initial="hidden" animate="visible" variants={stagger}>
          <motion.div className="flex items-start gap-8 mb-6" variants={stagger}>
            <motion.div
              variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
              className="shrink-0"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden border border-border">
                <ImageWithFallback
                  src={profilePhoto}
                  alt="Divyanshu Yadav"
                  className="w-full h-full object-cover object-[60%_20%]"
                />
              </div>
            </motion.div>
            <div>
              <motion.h1
                variants={fadeUp}
                className="text-5xl md:text-6xl font-normal text-foreground tracking-tight leading-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Divyanshu Yadav
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="text-sm tracking-widest uppercase text-muted-foreground mt-2"
                style={{ fontFamily: "'Courier Prime', monospace", letterSpacing: "0.15em" }}
              >
                AI &amp; Data Science
              </motion.p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-foreground">
            <a href="mailto:divyanshuyadav.dev@gmail.com" className="flex items-center gap-2 hover:text-foreground transition-colors duration-200">
              <Mail size={13} />
              divyanshuyadav.dev@gmail.com
            </a>
            <a href="https://linkedin.com/in/divyanshuyadav-dev" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-foreground transition-colors duration-200">
              <Linkedin size={13} />
              divyanshuyadav-dev
            </a>
            <a href="https://github.com/divyanshuyadav-dev" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-foreground transition-colors duration-200">
              <Github size={13} />
              divyanshuyadav-dev
            </a>
          </motion.div>
        </motion.header>

        <AnimRule />

        {/* ── About ───────────────────────────────── */}
        <FadeSection>
          <Section title="About">
            <p className="text-lg leading-relaxed text-foreground/80">
              AI &amp; Data Science student with hands-on experience in machine learning, computer vision,
              and algorithm optimization through research and development projects. Skilled in Python,
              TensorFlow, PyTorch, SQL, efficient model design, deployment workflows, and applied machine
              learning systems.
            </p>
          </Section>
        </FadeSection>

        <AnimRule />

        {/* ── Experience ──────────────────────────── */}
        <div ref={researchRef} className="relative">
          <DoodleWrapper active={researchInView}>
            <ResearchDoodle active={researchInView} />
          </DoodleWrapper>
          <div className="relative">
            <FadeSection>
              <Section title="Work Experience">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
                    <h3 className="text-xl font-normal text-foreground" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      Research Intern
                    </h3>
                    <span className="text-sm text-muted-foreground" style={{ fontFamily: "'Courier Prime', monospace" }}>
                      Jun 2025 – Oct 2025
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-5 italic">IIT-BHU, Varanasi</p>
                  <motion.ul
                    className="space-y-3"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    variants={stagger}
                  >
                    {[
                      "Developed the APB-YOLO lightweight detection framework integrating attention mechanisms and learnable pruning, reducing model parameters by nearly 48% while improving detection performance.",
                      "Trained and evaluated models on the institute's HPC cluster using large-scale multi-GPU experimentation with PyTorch and Ultralytics YOLOv8.",
                      "Curated and preprocessed livestock datasets and validated feature localization using Grad-CAM explainability analysis.",
                      "Contributed toward efficient edge-deployable livestock monitoring systems for real-time smart farming applications.",
                    ].map((item, i) => (
                      <motion.li key={i} variants={fadeUp} className="flex gap-3 text-base leading-relaxed text-foreground/80">
                        <span className="text-muted-foreground shrink-0 mt-0.5">—</span>
                        {item}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </Section>
            </FadeSection>
          </div>
        </div>

        <AnimRule />

        {/* ── Projects ────────────────────────────── */}
        <FadeSection>
          <Section title="Projects">
            <div className="space-y-12">

              {/* Chess Engine */}
              <div ref={chessRef} className="relative">
                <DoodleWrapper active={chessInView} side="right">
                  <ChessDoodle active={chessInView} />
                </DoodleWrapper>
                <div className="relative">
                  <div className="mb-2">
                    <h3 className="text-xl font-normal text-foreground" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      Chess Engine with Alpha-Beta Pruning
                    </h3>
                  </div>
                  <p className="text-base leading-relaxed text-foreground/80 mb-4">
                    Built a Python chess engine using Minimax with Alpha-Beta pruning. Implemented move ordering
                    and node sorting techniques that improved pruning efficiency by approximately 30–40%. Used
                    the MVV-LVA heuristic for move prioritization.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Python", "Minimax", "Alpha-Beta Pruning", "MVV-LVA"].map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-border" />

              {/* Cattle Recognition */}
              <div ref={cattleRef} className="relative">
                <DoodleWrapper active={cattleInView} side="right">
                  <CattleDoodle active={cattleInView} />
                </DoodleWrapper>
                <div className="relative">
                  <div className="mb-2">
                    <h3 className="text-xl font-normal text-foreground" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      Cattle Breed Recognition System
                      <span className="text-base text-muted-foreground font-normal ml-2 italic">— SIH 2025</span>
                    </h3>
                  </div>
                  <p className="text-base leading-relaxed text-foreground/80 mb-2">
                    Built a cattle and buffalo breed recognition system using a curated 41-class dataset and
                    EfficientNet. Achieved 93.4% test accuracy and deployed both a 12 MB int8 TFLite model
                    for offline Android inference and a Flask API-based server model.
                  </p>
                  <p className="text-sm text-primary italic mb-4">93.4% test accuracy</p>
                  <div className="flex flex-wrap gap-2">
                    {["EfficientNet", "TFLite", "Flask", "Android", "Model Quantization"].map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </Section>
        </FadeSection>

        <AnimRule />

        {/* ── Education ───────────────────────────── */}
        <div ref={eduRef} className="relative">
          <DoodleWrapper active={eduInView} side="right">
            <EducationDoodle active={eduInView} />
          </DoodleWrapper>
          <div className="relative">
            <FadeSection>
              <Section title="Education">
                <div className="space-y-8">
                  <EduEntry
                    period="2024 – 2027"
                    degree="B.Tech in Artificial Intelligence & Data Science"
                    institution="Guru Gobind Singh Indraprastha University"
                    gpa="8.9 / 10"
                  />
                  <div className="border-t border-border" />
                  <EduEntry
                    period="2021 – 2024"
                    degree="Diploma in Computer Engineering"
                    institution="Delhi Skill and Entrepreneurship University"
                    gpa="9.1 / 10"
                  />
                </div>
              </Section>
            </FadeSection>
          </div>
        </div>

        <AnimRule />

        {/* ── Certifications ──────────────────────── */}
        <FadeSection>
          <Section title="Certifications">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
              <p className="text-base text-foreground">Software Developer Associate</p>
              <span className="text-sm text-muted-foreground" style={{ fontFamily: "'Courier Prime', monospace" }}>
                NASSCOM / PMKVY · 2023
              </span>
            </div>
          </Section>
        </FadeSection>

        <AnimRule />

        {/* ── Skills ──────────────────────────────── */}
        <FadeSection>
          <Section title="Skills">
            <motion.div
              className="space-y-5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={stagger}
            >
              {Object.entries(SKILLS).map(([category, items]) => (
                <motion.div key={category} variants={fadeUp} className="grid grid-cols-[140px_1fr] gap-4 items-baseline">
                  <span
                    className="text-xs text-muted-foreground tracking-widest uppercase pt-0.5"
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    {category}
                  </span>
                  <p className="text-base text-foreground/80 leading-relaxed">{items.join(", ")}</p>
                </motion.div>
              ))}
            </motion.div>
          </Section>
        </FadeSection>

        <AnimRule />

        {/* ── Footer ──────────────────────────────── */}
        <motion.footer
          className="pt-4 pb-4 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs text-muted-foreground tracking-widest uppercase" style={{ fontFamily: "'Courier Prime', monospace" }}>
            Divyanshu Yadav · 2025
          </p>
        </motion.footer>

      </div>
    </div>
  );
}

/* ── Sub-components ───────────────────────────────── */

function AnimRule() {
  return (
    <motion.div
      className="border-t border-border my-12"
      initial={{ scaleX: 0, originX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2
        className="text-xs tracking-widest uppercase text-muted-foreground mb-8"
        style={{ fontFamily: "'Courier Prime', monospace", letterSpacing: "0.18em" }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <motion.span
      whileHover={{ y: -1 }}
      transition={{ duration: 0.15 }}
      className="text-xs border border-border px-2.5 py-1 text-muted-foreground cursor-default"
      style={{ fontFamily: "'Courier Prime', monospace" }}
    >
      {children}
    </motion.span>
  );
}

function EduEntry({ period, degree, institution, gpa }: {
  period: string; degree: string; institution: string; gpa: string;
}) {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
        <h3 className="text-lg font-normal text-foreground" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          {degree}
        </h3>
        <span className="text-sm text-muted-foreground shrink-0" style={{ fontFamily: "'Courier Prime', monospace" }}>
          {period}
        </span>
      </div>
      <div className="flex items-baseline justify-between">
        <p className="text-sm text-muted-foreground italic">{institution}</p>
        <span className="text-sm text-primary" style={{ fontFamily: "'Courier Prime', monospace" }}>{gpa}</span>
      </div>
    </div>
  );
}
