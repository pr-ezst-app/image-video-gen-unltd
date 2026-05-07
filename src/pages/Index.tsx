import { useState, useEffect, useRef } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMAGE = "https://cdn.ezst.app/projects/9613f321-3115-4fb6-822c-edcd8cb5b9f9/files/293caa7f-76c5-4e2c-a7cb-48b42c3662f1.jpg";

const GALLERY_ITEMS = [
  { id: 1, title: "Ocean Sunrise", tag: "LANDSCAPE", duration: "4.2s", color: "#00ffe0", emoji: "🌊", desc: "Static photo → crashing waves, rising sun, moving clouds" },
  { id: 2, title: "Urban Pulse", tag: "CITY", duration: "6.8s", color: "#ff3cff", emoji: "🏙️", desc: "Still cityscape → bustling traffic, neon reflections, rain" },
  { id: 3, title: "Portrait Life", tag: "PEOPLE", duration: "3.5s", color: "#ffd700", emoji: "👤", desc: "Portrait photo → natural blinking, hair movement, breath" },
  { id: 4, title: "Forest Breath", tag: "NATURE", duration: "5.1s", color: "#00ffe0", emoji: "🌿", desc: "Forest image → swaying branches, light rays, birds" },
  { id: 5, title: "Storm Front", tag: "WEATHER", duration: "7.3s", color: "#ff3cff", emoji: "⛈️", desc: "Dark clouds photo → lightning, rolling thunder, rain" },
  { id: 6, title: "Product Reveal", tag: "COMMERCIAL", duration: "4.9s", color: "#ffd700", emoji: "✨", desc: "Product shot → dramatic cinematic reveal with particles" },
];

const TUTORIAL_STEPS = [
  { num: "01", title: "Upload Your Image", desc: "Drop any JPG, PNG or WebP. Portraits, landscapes, architecture — our AI handles all.", icon: "Upload", color: "#00ffe0" },
  { num: "02", title: "Choose Motion Style", desc: "Pick from 20+ motion presets or describe your vision in plain language.", icon: "Sliders", color: "#ff3cff" },
  { num: "03", title: "Configure AI Engine", desc: "Set duration, intensity, frame rate and advanced parameters with full precision.", icon: "Cpu", color: "#ffd700" },
  { num: "04", title: "Generate & Export", desc: "Get MP4, GIF or WebM output in seconds. Share or embed anywhere instantly.", icon: "Download", color: "#00ffe0" },
];

const MOTION_PRESETS = ["CINEMATIC", "PARALLAX", "ZOOM BURST", "RIPPLE", "WIND", "RAIN", "FIRE", "PARTICLES"];

export default function Index() {
  const [activeSection, setActiveSection] = useState("home");
  const [generatorFile, setGeneratorFile] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState("CINEMATIC");
  const [intensity, setIntensity] = useState(65);
  const [duration, setDuration] = useState(4);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generated, setGenerated] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hoveredGallery, setHoveredGallery] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleGenerate = () => {
    setIsGenerating(true);
    setProgress(0);
    setGenerated(false);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          setGenerated(true);
          return 100;
        }
        return p + Math.random() * 8 + 2;
      });
    }, 120);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setGeneratorFile(URL.createObjectURL(file));
      setGenerated(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Cursor glow */}
      <div
        className="fixed pointer-events-none z-50 w-64 h-64 rounded-full"
        style={{
          left: cursorPos.x - 128, top: cursorPos.y - 128,
          background: "radial-gradient(circle, rgba(0,255,224,0.04) 0%, transparent 70%)",
          transition: "left 0.1s ease, top 0.1s ease",
        }}
      />

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Background mesh */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] rounded-full opacity-10 animate-pulse-glow"
          style={{ background: "radial-gradient(circle, #00ffe0 0%, transparent 70%)", top: "-200px", right: "-100px" }} />
        <div className="absolute w-[500px] h-[500px] rounded-full animate-pulse-glow"
          style={{ background: "radial-gradient(circle, #ff3cff 0%, transparent 70%)", bottom: "-150px", left: "-150px", opacity: 0.08, animationDelay: "1s" }} />
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "linear-gradient(rgba(0,255,224,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,224,0.3) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
      </div>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-8 py-5 flex items-center justify-between" style={{ backdropFilter: "blur(20px)", background: "rgba(10,10,10,0.6)" }}>
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-sm flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00ffe0, #ff3cff)" }}>
            <span className="font-display text-black text-sm leading-none">M</span>
          </div>
          <span className="font-display text-lg tracking-widest gradient-text animate-flicker">MOTIONAI</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["home", "gallery", "generator", "tutorial"].map((s) => (
            <button key={s} onClick={() => setActiveSection(s)} className={`nav-link ${activeSection === s ? "active" : ""}`}>{s}</button>
          ))}
        </div>
        <button className="btn-primary text-xs px-5 py-2.5">
          <Icon name="Zap" size={12} />
          Get Started
        </button>
      </nav>

      {/* ===== HOME ===== */}
      {activeSection === "home" && (
        <section className="relative min-h-screen flex flex-col justify-center px-8 pt-20">
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8" style={{ animation: "slide-up 0.7s ease-out forwards" }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/5">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] animate-pulse" />
                <span className="font-mono-custom text-[10px] tracking-widest text-[var(--cyan)]">ADVANCED AI VIDEO ENGINE V3.0</span>
              </div>
              <div>
                <h1 className="font-display text-[80px] md:text-[100px] leading-none text-white">ANIMATE</h1>
                <h1 className="font-display text-[80px] md:text-[100px] leading-none gradient-text">THE STILL</h1>
              </div>
              <p className="text-white/50 text-lg leading-relaxed max-w-md font-light">
                Transform any static image into breathtaking video using our proprietary neural motion synthesis. No video editing skills required.
              </p>
              <div className="flex items-center gap-4 flex-wrap">
                <button className="btn-primary" onClick={() => setActiveSection("generator")}>
                  <Icon name="Play" size={13} />
                  Try Generator
                </button>
                <button className="btn-outline" onClick={() => setActiveSection("gallery")}>
                  <Icon name="Grid3x3" size={13} />
                  View Gallery
                </button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                {[["12K+", "Videos Created"], ["99.2%", "Quality Score"], ["4.8★", "User Rating"]].map(([val, label]) => (
                  <div key={label}>
                    <div className="font-display text-2xl gradient-text">{val}</div>
                    <div className="font-mono-custom text-[10px] text-white/30 tracking-widest">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-float">
              <div className="absolute inset-0 rounded-lg opacity-40 blur-3xl"
                style={{ background: "linear-gradient(135deg, rgba(0,255,224,0.3), rgba(255,60,255,0.3))" }} />
              <div className="relative border-gradient rounded-lg overflow-hidden">
                <img src={HERO_IMAGE} alt="MotionAI Hero" className="w-full h-[480px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-mono-custom text-[10px] text-white/50 tracking-widest">PROCESSING</div>
                      <div className="font-display text-sm text-[var(--cyan)]">Neural Motion Synthesis</div>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-[var(--cyan)]/40 flex items-center justify-center animate-spin-slow">
                      <Icon name="RefreshCw" size={14} className="text-[var(--cyan)]" />
                    </div>
                  </div>
                  <div className="mt-2 w-full h-0.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 rounded-full animate-pulse" style={{ background: "linear-gradient(90deg, var(--cyan), var(--magenta))" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Marquee */}
          <div className="absolute bottom-12 left-0 right-0 overflow-hidden opacity-15">
            <div className="flex gap-8 animate-marquee whitespace-nowrap">
              {[...Array(2)].map((_, i) =>
                MOTION_PRESETS.map((p) => (
                  <span key={`${i}-${p}`} className="font-display text-5xl text-white/30 shrink-0">{p} ·</span>
                ))
              )}
            </div>
          </div>
        </section>
      )}

      {/* ===== GALLERY ===== */}
      {activeSection === "gallery" && (
        <section className="min-h-screen pt-28 px-8 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-14">
              <div className="font-mono-custom text-[10px] tracking-widest text-[var(--cyan)] mb-3">— SHOWCASE</div>
              <h2 className="font-display text-[64px] leading-none text-white">GALLERY</h2>
              <p className="text-white/40 mt-3 max-w-lg">Real outputs from our AI engine. Every video was generated from a single static image.</p>
            </div>
            <div className="flex gap-3 mb-10 flex-wrap">
              {["ALL", "LANDSCAPE", "CITY", "PEOPLE", "NATURE"].map((tag) => (
                <button key={tag} className="font-mono-custom text-[10px] tracking-widest px-4 py-2 rounded-sm border transition-all duration-200"
                  style={{
                    borderColor: tag === "ALL" ? "var(--cyan)" : "rgba(255,255,255,0.1)",
                    color: tag === "ALL" ? "var(--cyan)" : "rgba(255,255,255,0.4)",
                    background: tag === "ALL" ? "rgba(0,255,224,0.05)" : "transparent",
                  }}>
                  {tag}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY_ITEMS.map((item) => (
                <div key={item.id} className="gallery-card rounded-sm overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
                  onMouseEnter={() => setHoveredGallery(item.id)}
                  onMouseLeave={() => setHoveredGallery(null)}>
                  <div className="relative h-52 overflow-hidden" style={{ background: `linear-gradient(135deg, rgba(0,0,0,0.8), ${item.color}18)` }}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-7xl opacity-30">{item.emoji}</span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
                      style={{ opacity: hoveredGallery === item.id ? 1 : 0 }}>
                      <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                        <Icon name="Play" size={20} className="text-white ml-1" />
                      </div>
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className="font-mono-custom text-[9px] tracking-widest px-2 py-1 rounded-sm" style={{ background: `${item.color}22`, color: item.color }}>{item.tag}</span>
                    </div>
                    <div className="absolute top-3 right-3 flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                      <span className="font-mono-custom text-[9px] text-white/50">{item.duration}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl text-white mb-1">{item.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon name="Cpu" size={11} className="text-white/20" />
                        <span className="font-mono-custom text-[9px] text-white/25">AI Generated</span>
                      </div>
                      <button className="font-mono-custom text-[9px] tracking-widest" style={{ color: item.color }}>DOWNLOAD →</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== GENERATOR ===== */}
      {activeSection === "generator" && (
        <section className="min-h-screen pt-28 px-8 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <div className="font-mono-custom text-[10px] tracking-widest text-[var(--cyan)] mb-3">— AI STUDIO</div>
              <h2 className="font-display text-[64px] leading-none text-white">GENERATOR</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-5">
                <div className="relative rounded-sm border-2 border-dashed transition-all duration-300 h-80 flex flex-col items-center justify-center cursor-pointer overflow-hidden"
                  style={{ borderColor: isDragging ? "var(--cyan)" : "rgba(255,255,255,0.1)", background: isDragging ? "rgba(0,255,224,0.03)" : "rgba(255,255,255,0.01)" }}
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}>
                  {generatorFile ? (
                    <>
                      <img src={generatorFile} alt="Upload" className="absolute inset-0 w-full h-full object-cover opacity-60" />
                      <div className="relative z-10 text-center">
                        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-400/20 flex items-center justify-center">
                          <Icon name="Check" size={20} className="text-green-400" />
                        </div>
                        <div className="font-mono-custom text-[10px] text-white/60 tracking-widest">IMAGE LOADED — CLICK TO CHANGE</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-16 h-16 mb-4 rounded-full flex items-center justify-center"
                        style={{ background: "rgba(0,255,224,0.08)", border: "1px solid rgba(0,255,224,0.2)" }}>
                        <Icon name="ImagePlus" size={24} className="text-[var(--cyan)]" />
                      </div>
                      <div className="font-display text-lg text-white/70">DROP IMAGE HERE</div>
                      <div className="font-mono-custom text-[9px] text-white/25 tracking-widest mt-2">JPG · PNG · WEBP · MAX 20MB</div>
                    </>
                  )}
                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
                    onChange={(e) => { const f = e.target.files?.[0]; if (f) { setGeneratorFile(URL.createObjectURL(f)); setGenerated(false); } }} />
                </div>

                <div>
                  <div className="font-mono-custom text-[9px] tracking-widest text-white/30 mb-3">MOTION PRESET</div>
                  <div className="grid grid-cols-4 gap-2">
                    {MOTION_PRESETS.map((p) => (
                      <button key={p} onClick={() => setSelectedPreset(p)}
                        className="font-mono-custom text-[8px] tracking-wider py-2 px-1 rounded-sm border transition-all duration-200 text-center"
                        style={{
                          borderColor: selectedPreset === p ? "var(--cyan)" : "rgba(255,255,255,0.08)",
                          color: selectedPreset === p ? "var(--cyan)" : "rgba(255,255,255,0.3)",
                          background: selectedPreset === p ? "rgba(0,255,224,0.06)" : "transparent",
                        }}>
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="step-card space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-mono-custom text-[9px] tracking-widest text-white/40">MOTION INTENSITY</span>
                      <span className="font-mono-custom text-[10px]" style={{ color: "var(--cyan)" }}>{intensity}%</span>
                    </div>
                    <input type="range" min={0} max={100} value={intensity} onChange={(e) => setIntensity(Number(e.target.value))} className="range-input w-full" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-mono-custom text-[9px] tracking-widest text-white/40">DURATION (SECONDS)</span>
                      <span className="font-mono-custom text-[10px]" style={{ color: "var(--magenta)" }}>{duration}s</span>
                    </div>
                    <input type="range" min={2} max={15} value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="range-input w-full" />
                  </div>
                </div>

                <div className="step-card space-y-4">
                  <div className="font-mono-custom text-[9px] tracking-widest text-white/30 mb-2">OUTPUT SETTINGS</div>
                  {[["FORMAT", ["MP4", "GIF", "WEBM"]], ["RESOLUTION", ["720p", "1080p", "4K"]], ["FPS", ["24", "30", "60"]]].map(([label, opts]) => (
                    <div key={label as string} className="flex items-center justify-between">
                      <span className="font-mono-custom text-[9px] text-white/30">{label as string}</span>
                      <div className="flex gap-1.5">
                        {(opts as string[]).map((o, i) => (
                          <button key={o} className="font-mono-custom text-[8px] px-2.5 py-1.5 rounded-sm border transition-all"
                            style={{
                              borderColor: i === 1 ? "var(--cyan)" : "rgba(255,255,255,0.08)",
                              color: i === 1 ? "var(--cyan)" : "rgba(255,255,255,0.3)",
                              background: i === 1 ? "rgba(0,255,224,0.06)" : "transparent",
                            }}>
                            {o}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {!isGenerating && !generated && (
                  <button className="btn-primary w-full py-4 text-sm" onClick={handleGenerate}>
                    <Icon name="Sparkles" size={15} />
                    Generate Video
                  </button>
                )}

                {isGenerating && (
                  <div className="step-card">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono-custom text-[9px] text-white/40 tracking-widest">SYNTHESIZING MOTION</span>
                      <span className="font-mono-custom text-[10px]" style={{ color: "var(--cyan)" }}>{Math.round(Math.min(progress, 100))}%</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-200"
                        style={{ width: `${Math.min(progress, 100)}%`, background: "linear-gradient(90deg, var(--cyan), var(--magenta))" }} />
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cyan)] animate-pulse" />
                      <span className="font-mono-custom text-[9px] text-white/25">Neural inference running<span className="animate-blink">_</span></span>
                    </div>
                  </div>
                )}

                {generated && (
                  <div className="step-card" style={{ borderColor: "rgba(0,255,224,0.25)" }}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-sm flex items-center justify-center" style={{ background: "rgba(0,255,224,0.15)" }}>
                        <Icon name="Check" size={16} className="text-[var(--cyan)]" />
                      </div>
                      <div>
                        <div className="font-display text-base" style={{ color: "var(--cyan)" }}>VIDEO READY</div>
                        <div className="font-mono-custom text-[9px] text-white/30">{selectedPreset} · {duration}s · 1080p</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button className="btn-primary flex-1 py-3">
                        <Icon name="Download" size={13} />
                        Download
                      </button>
                      <button className="btn-outline flex-1 py-3" onClick={() => { setGenerated(false); setProgress(0); }}>
                        <Icon name="RotateCcw" size={13} />
                        New
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== TUTORIAL ===== */}
      {activeSection === "tutorial" && (
        <section className="min-h-screen pt-28 px-8 pb-20">
          <div className="max-w-5xl mx-auto">
            <div className="mb-14">
              <div className="font-mono-custom text-[10px] tracking-widest text-[var(--cyan)] mb-3">— HOW IT WORKS</div>
              <h2 className="font-display text-[64px] leading-none text-white">TUTORIAL</h2>
              <p className="text-white/40 mt-3 max-w-lg">From static image to cinematic video in four steps. No experience needed.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 mb-16">
              {TUTORIAL_STEPS.map((step) => (
                <div key={step.num} className="step-card group">
                  <div className="flex items-start gap-5">
                    <div className="font-display text-5xl leading-none" style={{ color: `${step.color}30` }}>{step.num}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-sm flex items-center justify-center" style={{ background: `${step.color}15`, border: `1px solid ${step.color}25` }}>
                          <Icon name={step.icon} fallback="Circle" size={15} style={{ color: step.color }} />
                        </div>
                        <h3 className="font-display text-lg text-white">{step.title}</h3>
                      </div>
                      <p className="text-white/40 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-8">
              <div className="font-mono-custom text-[9px] tracking-widest text-white/25 mb-6">FREQUENTLY ASKED</div>
              <div className="space-y-3">
                {[
                  ["What image formats are supported?", "JPG, PNG, WEBP and RAW formats up to 20MB. Higher resolution images produce sharper video output."],
                  ["How long does generation take?", "Most videos generate in 15–45 seconds depending on duration, resolution and server load."],
                  ["Can I use generated videos commercially?", "Yes — all videos come with a full commercial license. Use them anywhere."],
                  ["What makes your AI different?", "Our proprietary Neural Motion Synthesis analyzes scene depth, lighting and physics to produce photorealistic natural motion — not just zoom or pan effects."],
                ].map(([q, a], i) => (
                  <details key={i} className="step-card cursor-pointer">
                    <summary className="flex items-center justify-between list-none">
                      <span className="font-body font-medium text-white/75 text-sm">{q}</span>
                      <Icon name="ChevronDown" size={14} className="text-white/25" />
                    </summary>
                    <p className="text-white/40 text-sm leading-relaxed mt-3 pt-3 border-t border-white/5">{a}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className="rounded-sm p-10 text-center relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, rgba(0,255,224,0.06) 0%, rgba(255,60,255,0.06) 100%)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(circle at 50% 50%, var(--cyan), transparent 60%)" }} />
              <div className="relative">
                <div className="font-display text-4xl text-white mb-3">READY TO ANIMATE?</div>
                <p className="text-white/40 text-sm mb-6">Start free — no credit card required</p>
                <button className="btn-primary mx-auto px-10 py-4 text-sm" onClick={() => setActiveSection("generator")}>
                  <Icon name="Sparkles" size={15} />
                  Launch Generator
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mobile Nav */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 md:hidden">
        <div className="flex items-center gap-1 px-4 py-3 rounded-full" style={{ background: "rgba(15,15,15,0.9)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(20px)" }}>
          {[["home", "Home"], ["gallery", "Image"], ["generator", "Sparkles"], ["tutorial", "BookOpen"]].map(([s, icon]) => (
            <button key={s} onClick={() => setActiveSection(s)} className="px-4 py-2 rounded-full transition-all duration-200"
              style={{ background: activeSection === s ? "rgba(0,255,224,0.1)" : "transparent" }}>
              <Icon name={icon} fallback="Circle" size={16} style={{ color: activeSection === s ? "var(--cyan)" : "rgba(255,255,255,0.3)" }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}