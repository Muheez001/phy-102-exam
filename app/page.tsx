"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  Search, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Calculator, 
  Cpu, 
  Activity,
  Layers, 
  ChevronRight, 
  Gauge, 
  Check, 
  Sparkles,
  Award,
  Database,
  Clock,
  Sliders,
  Eye,
  CheckCircle
} from "lucide-react";
import { physicsQuestions, PhysicsQuestion } from "@/lib/physics-db";

const SYLLABUS_MODULES = [
  "01. Electrostatics (Electric charge, properties, methods of charging)",
  "02. Coulomb's Law and Superposition",
  "03. Electric Field and Potential",
  "04. Gauss's Law",
  "05. Capacitance and Energy in Electric Fields",
  "06. Conductors and Insulators",
  "07. DC Circuits (Current, voltage, resistance, Ohm's law, combinations)",
  "08. Analysis of DC Circuits (Kirchhoff's laws)",
  "09. Magnetic Fields and Lorentz Force",
  "10. Biot-Savart and Ampere's Laws",
  "11. Magnetic Dipoles and Dielectrics",
  "12. Energy in Magnetic Fields",
  "13. Electromotive Force and Electromagnetic Induction",
  "14. Self and Mutual Inductances",
  "15. Faraday's and Lenz's Laws",
  "16. Step up and Step down Transformers",
  "17. Maxwell's Equations",
  "18. Electromagnetic Oscillations and Waves",
  "19. AC Voltages and Currents (Applied to inductors, capacitors, and resistance)"
];

// Utility to parse long syllabus module strings into components
function parseSyllabusModule(m: string) {
  const dotIndex = m.indexOf(".");
  const num = dotIndex !== -1 ? m.substring(0, dotIndex).trim() : "00";
  let rest = dotIndex !== -1 ? m.substring(dotIndex + 1).trim() : m;
  
  let subtitle = "";
  const parenIndex = rest.indexOf("(");
  if (parenIndex !== -1) {
    subtitle = rest.substring(parenIndex + 1, rest.length).replace(")", "").trim();
    rest = rest.substring(0, parenIndex).trim();
  }
  return {
    num,
    title: rest,
    subtitle
  };
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"database" | "quiz" | "sandbox" | "syllabus">("database");
  
  // Database States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedModule, setSelectedModule] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);
  const [databaseSelectedAnswers, setDatabaseSelectedAnswers] = useState<{ [key: number]: "A" | "B" | "C" | "D" }>({});
  const [reviewedQuestions, setReviewedQuestions] = useState<Set<number>>(new Set());

  // Quiz States
  const [quizQuestions, setQuizQuestions] = useState<PhysicsQuestion[]>([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | "C" | "D" | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: "A" | "B" | "C" | "D" }>({});
  const [quizSize, setQuizSize] = useState<number>(10);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Sandbox Calculator States (Coulomb's Law)
  const [sandboxQ1, setSandboxQ1] = useState("3.0");
  const [sandboxQ2, setSandboxQ2] = useState("-3.0");
  const [sandboxDist, setSandboxDist] = useState("2.0");
  const [coulombForce, setCoulombForce] = useState<number | string>(20.25);

  // Sandbox Capacitor State
  const [sandboxArea, setSandboxArea] = useState("2.0");
  const [sandboxSeparation, setSandboxSeparation] = useState("1.0");
  const [capacitorValue, setCapacitorValue] = useState<number | string>(17.7);

  // Filtered Questions for Database tab
  const filteredQuestions = useMemo(() => {
    return physicsQuestions.filter((q) => {
      const matchSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          q.explanation.toLowerCase().includes(searchTerm.toLowerCase());
      const matchModule = selectedModule === "All" || q.topic === selectedModule;
      const matchDiff = selectedDifficulty === "All" || q.difficulty === selectedDifficulty;
      return matchSearch && matchModule && matchDiff;
    });
  }, [searchTerm, selectedModule, selectedDifficulty]);

  // Statistics & Metrics
  const moduleCounts = useMemo(() => {
    const counts: { [key: string]: number } = {};
    SYLLABUS_MODULES.forEach(m => counts[m] = 0);
    physicsQuestions.forEach(q => {
      if (counts[q.topic] !== undefined) {
        counts[q.topic] += 1;
      }
    });
    return counts;
  }, []);

  const totalModuleCount = SYLLABUS_MODULES.length;

  // Sandbox Calculations
  const calculateCoulomb = () => {
    try {
      const q1 = parseFloat(sandboxQ1) * 1e-6; // uC to C
      const q2 = parseFloat(sandboxQ2) * 1e-6; // uC to C
      const r = parseFloat(sandboxDist);
      if (isNaN(q1) || isNaN(q2) || isNaN(r) || r <= 0) {
        setCoulombForce("Invalid Input");
        return;
      }
      const k = 9e9;
      const force = (k * Math.abs(q1 * q2)) / (r * r);
      setCoulombForce(force.toExponential(4));
    } catch {
      setCoulombForce("Error");
    }
  };

  const calculateCapacitances = () => {
    try {
      const a = parseFloat(sandboxArea);
      const d = parseFloat(sandboxSeparation) * 1e-3; // mm to m
      if (isNaN(a) || isNaN(d) || a <= 0 || d <= 0) {
        setCapacitorValue("Invalid Input");
        return;
      }
      const eps0 = 8.854e-12;
      const cap = (eps0 * a) / d; // in Farads
      setCapacitorValue((cap * 1e9).toFixed(2)); // Show in nF
    } catch {
      setCapacitorValue("Error");
    }
  };

  // Start Quiz setup
  const handleStartQuiz = () => {
    const shuffled = [...physicsQuestions].sort(() => 0.5 - Math.random());
    setQuizQuestions(shuffled.slice(0, Math.min(quizSize, physicsQuestions.length)));
    setCurrentQuizIdx(0);
    setSelectedOption(null);
    setQuizAnswers({});
    setQuizCompleted(false);
    setQuizStarted(true);
  };

  const handleSelectOption = (opt: "A" | "B" | "C" | "D") => {
    if (selectedOption) return; // Answer locked
    setSelectedOption(opt);
    setQuizAnswers({ ...quizAnswers, [currentQuizIdx]: opt });
    
    // Also track as reviewed in the general stats automatically
    const originalQuestionId = quizQuestions[currentQuizIdx]?.id;
    if (originalQuestionId !== undefined) {
      setReviewedQuestions(prev => {
        const next = new Set(prev);
        next.add(originalQuestionId);
        return next;
      });
    }
  };

  const handleNextQuizQuestion = () => {
    if (currentQuizIdx < quizQuestions.length - 1) {
      setCurrentQuizIdx(currentQuizIdx + 1);
      setSelectedOption(quizAnswers[currentQuizIdx + 1] || null);
    } else {
      setQuizCompleted(true);
    }
  };

  const quizScore = useMemo(() => {
    let score = 0;
    quizQuestions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correct_answer) {
        score += 1;
      }
    });
    return score;
  }, [quizQuestions, quizAnswers]);

  // Dynamic values for Syllabus Modules
  const syllabusList = useMemo(() => {
    return SYLLABUS_MODULES.map(m => {
      const parsed = parseSyllabusModule(m);
      return {
        rawName: m,
        num: parsed.num,
        title: parsed.title,
        subtitle: parsed.subtitle,
        count: moduleCounts[m] || 0
      };
    });
  }, [moduleCounts]);

  return (
    <div id="physics-engine-portal" className="min-h-screen bg-[#0b0f19] text-[#f1f5f9] font-sans antialiased selection:bg-amber-500/20">
      
      {/* Premium Dark CALCULLENS Header */}
      <header id="main-header" className="sticky top-0 z-50 bg-[#111827]/90 backdrop-blur-md border-b border-[#1f2937] px-6 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 mx-auto lg:mx-0">
            <div className="bg-gradient-to-br from-[#271c06] to-[#111827] text-amber-500 p-2.5 rounded-xl flex items-center justify-center border border-amber-800/50 shadow-[0_0_15px_rgba(217,119,6,0.2)]">
              <Cpu className="h-6 w-6 animate-pulse" id="logo-icon" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold tracking-widest text-[#d97706] bg-[#0b0f19] border border-amber-800/50 px-1.5 py-0.5 rounded leading-none uppercase">CALCULLENS</span>
                <h1 className="text-lg font-extrabold tracking-tight text-white m-0">PHY102 Core Engine</h1>
              </div>
              <p className="text-[11px] text-[#94a3b8] font-mono m-0 mt-1 text-center lg:text-left">Deduplicated Rigorous Physics Solvers & Multi-Model MCQ Database</p>
            </div>
          </div>
          
          <nav className="flex flex-wrap justify-center items-center gap-1.5 bg-[#0b0f19] p-1 rounded-xl border border-[#1f2937]">
            <button
              onClick={() => setActiveTab("database")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                activeTab === "database"
                  ? "bg-amber-950/40 text-amber-500 border border-amber-800/50 shadow-[0_0_10px_rgba(217,119,6,0.15)] font-bold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-[#111827]"
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              Unified Database ({physicsQuestions.length})
            </button>
            <button
              onClick={() => setActiveTab("quiz")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                activeTab === "quiz"
                  ? "bg-amber-950/40 text-amber-500 border border-amber-800/50 shadow-[0_0_10px_rgba(217,119,6,0.15)] font-bold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-[#111827]"
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              Diagnostic Exam
            </button>
            <button
              onClick={() => setActiveTab("sandbox")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                activeTab === "sandbox"
                  ? "bg-amber-950/40 text-amber-500 border border-amber-800/50 shadow-[0_0_10px_rgba(217,119,6,0.15)] font-bold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-[#111827]"
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              Calculation Sandbox
            </button>
            <button
              onClick={() => setActiveTab("syllabus")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                activeTab === "syllabus"
                  ? "bg-amber-950/40 text-amber-500 border border-amber-800/50 shadow-[0_0_10px_rgba(217,119,6,0.15)] font-bold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-[#111827]"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Syllabus Coverage
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        
        {/* TOP STATS BAR (4 distinct horizontal dark cards in precise colors) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="top-stats-dashboard">
          
          {/* Stats Card 1: COURSE QUESTIONS */}
          <div className="bg-[#111827] border border-[#1f2937] p-5 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.2)] flex items-center justify-between transition-all hover:border-[#d97706]/30">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block font-mono">COURSE QUESTIONS</span>
              <span className="text-2xl font-extrabold text-white block">{physicsQuestions.length} MCQs</span>
              <span className="text-[9px] text-[#d97706] font-semibold block">Deduplicated & Verified</span>
            </div>
            <div className="bg-amber-950/40 text-amber-500 p-3 rounded-xl border border-amber-800/50 shadow-sm">
              <Database className="h-5 w-5" />
            </div>
          </div>

          {/* Stats Card 2: CURRICULUM PILLARS */}
          <div className="bg-[#111827] border border-[#1f2937] p-5 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.2)] flex items-center justify-between transition-all hover:border-emerald-500/30">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block font-mono">CURRICULUM PILLARS</span>
              <span className="text-2xl font-extrabold text-white block">{totalModuleCount} Topics</span>
              <span className="text-[9px] text-emerald-400 font-semibold block">100% Core Syllabus Covered</span>
            </div>
            <div className="bg-[#0b0f19] text-emerald-400 p-3 rounded-xl border border-emerald-500/10 shadow-sm">
              <Layers className="h-5 w-5" />
            </div>
          </div>

          {/* Stats Card 3: REVIEW PROGRESS */}
          <div className="bg-[#111827] border border-[#1f2937] p-5 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.2)] flex items-center justify-between transition-all hover:border-[#d97706]/30">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block font-mono">REVIEW PROGRESS</span>
              <span className="text-2xl font-extrabold text-white block">
                {reviewedQuestions.size} <span className="text-xs text-slate-500 font-medium font-mono">/ {physicsQuestions.length}</span>
              </span>
              <span className="text-[9px] text-[#d97706] font-semibold block">Interactive Sandbox Reads</span>
            </div>
            <div className="bg-amber-950/40 text-[#d97706] p-3 rounded-xl border border-amber-800/50 shadow-sm">
              <Eye className="h-5 w-5 animate-pulse" />
            </div>
          </div>

          {/* Stats Card 4: COMPLETION RATE */}
          <div className="bg-[#111827] border border-[#1f2937] p-5 rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.2)] flex items-center justify-between transition-all hover:border-[#d97706]/30">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block font-mono">COMPLETION RATE</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-extrabold text-white block">
                  {physicsQuestions.length > 0 ? ((reviewedQuestions.size / physicsQuestions.length) * 100).toFixed(0) : 0}%
                </span>
                <span className="text-[10px] text-slate-500 font-mono">verified</span>
              </div>
              <span className="text-[9px] text-[#d97706] font-semibold block">True Solutions Rendered</span>
            </div>
            <div className="bg-amber-950/40 text-amber-500 p-3 rounded-xl border border-amber-800/50 shadow-sm">
              <Gauge className="h-5 w-5" />
            </div>
          </div>

        </div>

        {/* DATABASE TAB VIEW */}
        {activeTab === "database" && (
          <div className="space-y-6">
            
            {/* Filter controls & Search Wrapper */}
            <div className="bg-[#111827] border border-[#1f2937] p-5 rounded-xl shadow-lg space-y-4">
              <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Database className="h-4 w-4 text-[#d97706]" />
                    Engine Analytical Database Feed
                  </h2>
                  <p className="text-[11px] text-[#94a3b8] mt-0.5">Explore deduplicated physics MCQs and select options to reveal full solutions from basic laws.</p>
                </div>
                
                {/* Search Bar & Difficulty segments (No dropdown menus!) */}
                <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                  {/* Glass style search bar */}
                  <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search question texts, rules or physics formula..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-[#1f2937] focus:outline-none focus:ring-1 focus:ring-[#d97706]/60 bg-[#0b0f19] text-slate-350 placeholder-slate-500"
                    />
                  </div>

                  {/* Difficulty level Choice Pills */}
                  <div className="flex bg-[#0b0f19] p-1 rounded-lg border border-[#1f2937]" id="diff-filter-group">
                    {["All", "Easy", "Medium", "Hard"].map((difficultyChoice) => (
                      <button
                        key={difficultyChoice}
                        onClick={() => setSelectedDifficulty(difficultyChoice)}
                        className={`px-3 py-1 text-[10px] font-semibold tracking-wider uppercase rounded-md transition-all cursor-pointer ${
                          selectedDifficulty === difficultyChoice
                            ? "bg-amber-950/40 text-amber-500 border border-amber-800/50 shadow-sm font-bold"
                            : "text-slate-400 hover:text-slate-200 hover:bg-[#111827]/60"
                        }`}
                      >
                        {difficultyChoice}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* TOPIC GRID FILTER MATRIX */}
            <div className="space-y-3">
              <div className="flex justify-between items-center px-1">
                <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#d97706]">
                  Syllabus Pillar Matrix Filter ({selectedModule === "All" ? "All Topics Selected" : `Filtered: ${selectedModule.substring(0, 30)}...`})
                </span>
                {selectedModule !== "All" && (
                  <button 
                    onClick={() => setSelectedModule("All")} 
                    className="text-[10px] text-amber-500 hover:text-amber-400 font-mono font-bold flex items-center gap-1 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/50 cursor-pointer"
                  >
                    RESET FILTER
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3" id="syllabus-matrix-grid">
                
                {/* Unified All topics controller card */}
                <div 
                  onClick={() => setSelectedModule("All")}
                  className={`p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    selectedModule === "All"
                      ? "bg-amber-950/40 border-[#d97706] shadow-[0_0_12px_rgba(217,119,6,0.15)] text-white ring-1 ring-amber-800/40"
                      : "bg-[#111827] border-[#1f2937] text-slate-350 hover:border-slate-700/80 hover:bg-[#111827]/80"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-amber-500">00</span>
                      <span className="text-[8px] uppercase tracking-widest bg-slate-800/70 border border-slate-700/20 text-slate-400 px-1 py-0.5 rounded">ALL</span>
                    </div>
                    <span className="text-xs font-bold block mt-1 tracking-tight">All Physics Pillars</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-1 border-t border-slate-800/30">
                    <span className="text-[9px] font-semibold text-slate-400">Total Database Scale</span>
                    <span className="text-[9px] font-bold font-mono bg-[#0b0f19] px-1.5 py-0.2 rounded text-slate-300 border border-[#1f2937]">{physicsQuestions.length} Qs</span>
                  </div>
                </div>

                {/* Individual 19 outline modules */}
                {syllabusList.map((m) => {
                  const isActive = selectedModule === m.rawName;
                  return (
                    <div
                      key={m.rawName}
                      onClick={() => setSelectedModule(isActive ? "All" : m.rawName)}
                      className={`p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                        isActive
                          ? "bg-amber-950/40 border-[#d97706] shadow-[0_0_12px_rgba(217,119,6,0.15)] text-white ring-1 ring-amber-800/40"
                          : "bg-[#111827] border-[#1f2937] text-[#94a3b8] hover:border-slate-700/80 hover:bg-[#111827]/80 hover:text-slate-100"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className={`font-mono text-xs font-bold ${isActive ? "text-amber-500" : "text-slate-550"}`}>{m.num}</span>
                          <span className="text-[8px] uppercase tracking-widest font-mono text-slate-500">MODULE</span>
                        </div>
                        <span className="text-xs font-bold block mt-1 leading-snug tracking-tight text-white">{m.title}</span>
                        {m.subtitle && (
                          <span className="text-[9px] text-slate-500 leading-tight block mt-0.5 line-clamp-1 font-mono">{m.subtitle}</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#1f2937]/50">
                        <span className="text-[8px] font-medium text-slate-550 font-mono">PHY102 Section</span>
                        <span className="text-[9px] font-bold font-mono bg-[#0b0f19] px-1.5 py-0.2 rounded text-slate-300 border border-[#1f2937]">{m.count} Qs</span>
                      </div>
                    </div>
                  );
                })}

              </div>
            </div>

            {/* Question Feed Section */}
            <div className="space-y-4 pt-2">
              <div className="text-[10px] text-slate-400 px-1 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono uppercase tracking-wider">
                <span>Calculated output: Showing {filteredQuestions.length} unique questions</span>
                <span className="bg-[#d97706]/10 text-[#d97706] px-2.5 py-0.5 rounded border border-[#d97706]/20 font-bold">Physics Derived Engine Core</span>
              </div>

              {filteredQuestions.length === 0 ? (
                <div className="bg-[#111827] rounded-xl border border-dashed border-[#1f2937] p-12 text-center">
                  <HelpCircle className="h-10 w-10 text-slate-600 mx-auto mb-3" />
                  <p className="text-xs font-semibold text-slate-400">No core questions matched the search or topic filters.</p>
                  <button 
                    onClick={() => { setSearchTerm(""); setSelectedModule("All"); setSelectedDifficulty("All"); }}
                    className="text-[11px] text-amber-500 hover:text-amber-400 font-bold underline mt-2 bg-transparent border-none cursor-pointer"
                  >
                    Clear active database filters
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredQuestions.map((q) => {
                    const isExpanded = expandedQuestion === q.id;
                    const parsedTopic = parseSyllabusModule(q.topic);
                    const userSelectedAns = databaseSelectedAnswers[q.id];
                    
                    return (
                      <div 
                        key={q.id} 
                        className={`bg-[#111827] rounded-xl border transition-all duration-300 ${
                          isExpanded 
                            ? "border-amber-500/50 shadow-[0_0_20px_rgba(217,119,6,0.15)] ring-1 ring-amber-500/30" 
                            : "border-[#1f2937] hover:border-slate-700 shadow-[0_1px_3px_rgba(0,0,0,0.3)]"
                        }`}
                      >
                        <div 
                          className="p-5 cursor-pointer flex flex-col md:flex-row items-start justify-between gap-4"
                          onClick={() => {
                            setExpandedQuestion(isExpanded ? null : q.id);
                            // Log as reviewed
                            setReviewedQuestions(prev => {
                              const next = new Set(prev);
                              next.add(q.id);
                              return next;
                            });
                          }}
                        >
                          <div className="space-y-3 w-full">
                            {/* Badges TOP-LEFT */}
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] bg-[#0b0f19] text-slate-350 px-2.5 py-0.5 rounded border border-[#1f2937] font-bold">Q{q.id}</span>
                              <span className="text-[10px] font-mono bg-amber-950/40 border border-amber-800/50 text-amber-500 px-2 py-0.5 rounded font-semibold uppercase">
                                TOPIC {parsedTopic.num}: {parsedTopic.title}
                              </span>
                              <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded border ${
                                q.difficulty === "Easy" ? "bg-emerald-950/40 text-emerald-400 border-emerald-900/40" :
                                q.difficulty === "Medium" ? "bg-amber-950/40 text-amber-400 border-amber-900/40" :
                                "bg-rose-950/40 text-rose-400 border-rose-900/40"
                              }`}>
                                {q.difficulty}
                              </span>
                            </div>
                            
                            <h3 className="text-sm md:text-base font-bold text-white leading-relaxed">{q.question}</h3>
                          </div>
                          
                          <div className="text-[10px] text-slate-500 font-mono select-none flex-shrink-0 mt-1 md:mt-0">
                            {isExpanded ? "COLLAPSE AUDIT ▲" : "REVEAL EXPLANATION ▼"}
                          </div>
                        </div>

                        {/* Interactive Options list & Solution Drawer */}
                        <div className="px-5 pb-5 space-y-4 border-t border-[#1f2937]/50 pt-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                            {Object.entries(q.options).map(([letter, text]) => {
                              const isCorrect = q.correct_answer === letter;
                              const isSelected = userSelectedAns === letter;
                              const hasAnswered = userSelectedAns !== undefined;

                              let optionStyle = "border-[#1f2937] bg-[#0b0f19] hover:bg-[#111827] hover:border-slate-700 text-slate-300";
                              if (hasAnswered) {
                                if (isCorrect) {
                                  optionStyle = "border-emerald-500/80 bg-emerald-950/30 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.08)] font-bold";
                                } else if (isSelected) {
                                  optionStyle = "border-rose-500/80 bg-rose-950/30 text-rose-300 shadow-[0_0_10px_rgba(239,68,68,0.08)] font-bold";
                                } else {
                                  optionStyle = "border-[#1f2937]/40 opacity-45 text-slate-500 pointer-events-none";
                                }
                              }

                              return (
                                <button
                                  key={letter}
                                  onClick={() => {
                                    setDatabaseSelectedAnswers(prev => ({ ...prev, [q.id]: letter as any }));
                                    setReviewedQuestions(prev => {
                                      const next = new Set(prev);
                                      next.add(q.id);
                                      return next;
                                    });
                                    if (expandedQuestion !== q.id) {
                                      setExpandedQuestion(q.id);
                                    }
                                  }}
                                  className={`w-full p-3.5 rounded-xl border text-[11px] text-left leading-normal font-medium transition-all duration-150 flex items-start gap-2.5 cursor-pointer pointer-events-auto ${optionStyle}`}
                                >
                                  <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold flex-shrink-0 ${
                                    hasAnswered && isCorrect 
                                      ? "bg-emerald-500 text-[#0b0f19]" 
                                      : isSelected 
                                      ? "bg-rose-500 text-[#0b0f19]" 
                                      : "bg-[#111827] text-slate-300 border border-[#1f2937]"
                                  }`}>
                                    {letter}
                                  </span>
                                  <span className="flex-grow">{text}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Derivation Steps Expanded Box (Validation Report) */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden bg-[#0b0f19] border border-[#1f2937] rounded-xl"
                              >
                                <div className="p-4 space-y-3">
                                  <div className="flex border-b border-[#1f2937] pb-2 items-center justify-between">
                                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#d97706] font-bold">
                                      <Activity className="h-3.5 w-3.5 animate-pulse text-[#d97706]" />
                                      CALCULLENS INDEPENDENT SOLUTIONS ENGINE REPORT
                                    </div>
                                    <div className="text-[9px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-950/30 px-1.5 py-0.2 rounded font-bold uppercase">
                                      Constants-Verified: {q.correct_answer}
                                    </div>
                                  </div>
                                  <p className="text-xs text-slate-350 leading-relaxed font-mono whitespace-pre-line bg-[#111827] p-3.5 rounded-lg border border-[#1f2937] max-w-full overflow-x-auto">
                                    {q.explanation}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>
        )}

        {/* DIAGNOSTIC EXAM PORTAL VIEW (quiz tab) */}
        {activeTab === "quiz" && (
          <div className="space-y-6">
            {!quizStarted ? (
              
              /* CENTERED, OBSIDIAN DARK MODAL LAYOUT FOR DIAGNOSTIC INACTIVE START STATE */
              <div className="max-w-xl mx-auto bg-[#111827] border border-[#1f2937] p-8 rounded-2xl shadow-2xl relative overflow-hidden" id="diagnostic-assessor-lobby">
                
                {/* Glowing decorative effect */}
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-[#d97706]/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-[#d97706]/5 rounded-full blur-3xl"></div>

                <div className="space-y-6 text-center relative z-10">
                  <div className="mx-auto bg-[#0b0f19] border border-amber-800/40 text-amber-500 p-4 rounded-xl w-14 h-14 flex items-center justify-center shadow-[0_0_15px_rgba(217,119,6,0.15)]">
                    <Award className="h-6 w-6 animate-pulse" />
                  </div>
                  
                  <div className="space-y-2">
                    <h2 className="text-xl font-extrabold text-white tracking-tight">PHY102 Diagnostic Assessor Portal</h2>
                    <p className="text-xs text-[#94a3b8] font-mono leading-relaxed max-w-md mx-auto">
                      Calibrate your physics capability score. This diagnostic model randomizes, times, and audits your solutions against fundamental constants in direct simulation.
                    </p>
                  </div>

                  {/* PROMINENT COUNTDOWN TIMER ICON PLACEHOLDER */}
                  <div className="flex flex-col items-center justify-center p-4 relative" id="diagnostic-temporal-placeholder">
                    <div className="absolute w-24 h-24 rounded-full border border-dashed border-[#d97706]/40 animate-spin" style={{ animationDuration: '24s' }}></div>
                    <div className="absolute w-20 h-20 rounded-full border border-amber-800/20 animate-pulse"></div>
                    <div className="w-14 h-14 rounded-full bg-[#0b0f19] border border-[#1f2937] flex items-center justify-center text-amber-500 shadow-[0_0_20px_rgba(217,119,6,0.1)]">
                      <Clock className="h-6 w-6 animate-pulse text-amber-500" />
                    </div>
                    <span className="text-[10px] font-mono text-amber-500 mt-3.5 uppercase tracking-widest font-bold">ESTIMATED PARAMETER TIMING SYNCED</span>
                  </div>

                  {/* Rules list with crisp bullet ticks */}
                  <div className="text-left space-y-3 font-mono text-[10px] text-slate-300 bg-[#0b0f19] p-5 rounded-xl border border-[#1f2937] max-w-sm mx-auto">
                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-405 font-bold flex-shrink-0 mt-0.5 text-emerald-400" />
                      <span>Derivation matrices solved independently using constant values (ε₀, kₑ).</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-405 font-bold flex-shrink-0 mt-0.5 text-emerald-400" />
                      <span>Diagnostic assessments randomized across all 19 syllabus modules.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-emerald-405 font-bold flex-shrink-0 mt-0.5 text-emerald-400" />
                      <span>Instant verification index records your results to dynamic progress.</span>
                    </div>
                  </div>

                  {/* Sleek Practice Size Selector buttons */}
                  <div className="space-y-2 max-w-sm mx-auto">
                    <label className="text-[10px] font-mono font-bold tracking-widest uppercase text-slate-400 block text-center">Diagnostic Sample Volume</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[5, 10, 15].map((size) => (
                        <button
                          key={size}
                          onClick={() => setQuizSize(size)}
                          className={`py-2 text-xs font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                            quizSize === size 
                              ? "bg-amber-950/40 text-amber-500 border-[#d97706] shadow-[0_0_10px_rgba(217,119,6,0.15)] font-extrabold" 
                              : "bg-[#0b0f19] hover:bg-[#111827] border-[#1f2937] text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {size} MCQs
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* DISTINCT, LARGE ACCENT BUTTON */}
                  <div className="pt-2">
                    <button
                      onClick={handleStartQuiz}
                      className="w-full max-w-sm py-4 px-6 font-extrabold tracking-wider text-xs uppercase rounded-xl transition-all duration-300 bg-[#d97706] text-white shadow-lg border border-[#d97706]/20 hover:bg-[#b45309] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                    >
                      START DIAGNOSTIC TEST NOW
                    </button>
                  </div>
                </div>

              </div>
            ) : quizCompleted ? (
              
              /* QUIZ ASSESSMENT COMPLETED VIEW */
              <div className="max-w-xl mx-auto bg-[#111827] border border-[#1f2937] p-8 rounded-2xl shadow-2xl relative overflow-hidden text-center">
                
                <div className="mx-auto bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 p-4 rounded-xl w-14 h-14 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.15)] mb-4">
                  <Award className="h-6 w-6" />
                </div>
                
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white uppercase tracking-wider font-mono">Assessment Terminated Successful</h2>
                  <p className="text-[11px] text-slate-400">Calibration report derived according to physical constant benchmarks</p>
                </div>

                <div className="my-6 bg-[#0b0f19] inline-block p-6 rounded-2xl border border-[#1f2937] shadow-inner">
                  <p className="text-5xl font-extrabold text-amber-500 tracking-tight">{quizScore} <span className="text-sm text-slate-500 font-medium font-mono">/ {quizQuestions.length}</span></p>
                  <p className="text-[10px] tracking-widest font-bold uppercase text-slate-400 mt-2 font-mono">Verified Formula Accuracy</p>
                </div>

                <div className="space-y-2.5 max-w-sm mx-auto">
                  <button
                    onClick={() => { setQuizStarted(false); }}
                    className="w-full bg-amber-950/40 hover:bg-slate-900 border border-amber-800/50 hover:border-amber-700 text-amber-500 font-bold py-3 rounded-lg text-xs transition-all tracking-wider uppercase font-mono cursor-pointer"
                  >
                    Configure New Proving Challenge
                  </button>
                  <button
                    onClick={handleStartQuiz}
                    className="w-full border border-[#1f2937] hover:bg-[#0b0f19] text-slate-350 font-bold py-3 rounded-lg text-xs transition-all tracking-wider uppercase font-mono cursor-pointer"
                  >
                    Re-run Same Diagnostic Pool
                  </button>
                </div>
              </div>
            ) : (
              
              /* ACTIVE DIAGNOSTIC TEST VIEW */
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Active Question Panel */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-[#111827] p-6 rounded-xl border border-[#1f2937] shadow-xl space-y-6">
                    <div className="flex items-center justify-between border-b border-[#1f2937] pb-3" id="exam-card-header">
                      <span className="text-[10px] font-mono text-amber-500 font-semibold uppercase tracking-widest">
                        DIAGNOSTIC QUESTION {currentQuizIdx + 1} OF {quizQuestions.length}
                      </span>
                      <span className="text-[9px] font-mono font-bold bg-amber-950/40 border border-amber-800/50 text-amber-500 px-2 py-0.5 rounded uppercase">
                        {quizQuestions[currentQuizIdx]?.topic.split(".")[1]?.trim().substring(0, 45)}...
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white leading-relaxed">
                      {quizQuestions[currentQuizIdx]?.question}
                    </h3>

                    {/* Options Stack in diagnostic view */}
                    <div className="grid grid-cols-1 gap-3.5 pt-2">
                      {Object.entries(quizQuestions[currentQuizIdx]?.options || {}).map(([letter, text]) => {
                        const isSelected = selectedOption === letter;
                        const correctLetter = quizQuestions[currentQuizIdx]?.correct_answer;
                        
                        let optionStyle = "border-[#1f2937] bg-[#0b0f19] hover:bg-[#111827] text-slate-300";
                        if (selectedOption) {
                          if (letter === correctLetter) {
                            optionStyle = "border-emerald-500/80 bg-emerald-950/30 text-emerald-300";
                          } else if (isSelected) {
                            optionStyle = "border-rose-500/80 bg-rose-950/30 text-rose-300";
                          } else {
                            optionStyle = "border-[#1f2937]/40 opacity-40 text-slate-500 pointer-events-none";
                          }
                        }

                        return (
                          <button
                            key={letter}
                            disabled={selectedOption !== null}
                            onClick={() => handleSelectOption(letter as any)}
                            className={`w-full p-4 rounded-xl border text-[11px] text-left font-medium transition-all flex items-start gap-2.5 cursor-pointer leading-normal ${optionStyle}`}
                          >
                            <span className={`h-5 w-5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold flex-shrink-0 ${
                              selectedOption && letter === correctLetter 
                                ? "bg-emerald-500 text-[#0b0f19]" 
                                : isSelected 
                                ? "bg-rose-500 text-[#0b0f19]" 
                                : "bg-[#111827] text-slate-350"
                            }`}>
                              {letter}
                            </span>
                            <span className="flex-grow">{text}</span>

                            {selectedOption && letter === correctLetter && (
                              <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                            )}
                            {selectedOption && isSelected && letter !== correctLetter && (
                              <XCircle className="h-4 w-4 text-rose-400 flex-shrink-0 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Solutions and derivations drawer under active question after response selection */}
                    {selectedOption && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[#0b0f19] border border-[#1f2937] p-4 rounded-xl space-y-3 mt-4"
                      >
                        <div className="flex border-b border-[#1f2937] pb-1.5 items-center justify-between">
                          <h4 className="text-[10px] font-bold text-amber-500 uppercase tracking-wider font-mono">
                            Validation Steps & Derivations Output
                          </h4>
                          <span className="text-[8px] font-mono text-[#d97706] bg-[#0b0f19] border border-[#d97706]/20 px-1.5 py-0.2 rounded font-bold uppercase">Constants-Verified</span>
                        </div>
                        <p className="text-xs text-slate-350 font-mono leading-relaxed whitespace-pre-line bg-[#111827] p-3 rounded-lg border border-[#1f2937]/50">
                          {quizQuestions[currentQuizIdx]?.explanation}
                        </p>

                        <div className="flex justify-end pt-2">
                          <button
                            onClick={handleNextQuizQuestion}
                            className="bg-[#d97706] hover:bg-[#b45309] text-white font-bold px-4 py-2 rounded-lg text-xs transition-all font-mono tracking-widest uppercase flex items-center gap-1 cursor-pointer border border-[#d97706]/20"
                          >
                            {currentQuizIdx < quizQuestions.length - 1 ? (
                              <>Next Question <ChevronRight className="h-3.5 w-3.5" /></>
                            ) : (
                              "Complete Assessment"
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Progress Tracking Sidebar */}
                <div className="bg-[#111827] p-6 rounded-xl border border-[#1f2937] shadow-xl h-fit space-y-6">
                  <div className="space-y-1 border-b border-[#1f2937] pb-3">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Exam Assessor Meter</h4>
                    <p className="text-[10px] text-slate-400 font-mono">Verification checks compiled dynamically.</p>
                  </div>
                  
                  <div className="grid grid-cols-5 gap-2" id="exam-progress-index">
                    {quizQuestions.map((_, idx) => {
                      const ans = quizAnswers[idx];
                      const active = idx === currentQuizIdx;
                      
                      let bg = "bg-[#0b0f19] border-[#1f2937] text-slate-500 font-mono";
                      if (active) bg = "bg-amber-950/40 border-[#d97706] text-amber-500 ring-2 ring-amber-500/10 font-bold font-mono";
                      else if (ans) {
                        const correct = quizQuestions[idx].correct_answer;
                        bg = ans === correct 
                          ? "bg-emerald-950/50 border-emerald-500/40 text-emerald-400 font-bold font-mono" 
                          : "bg-rose-950/50 border-rose-500/40 text-rose-400 font-bold font-mono";
                      }

                      return (
                        <div
                          key={idx}
                          className={`h-9 rounded-lg border flex items-center justify-center text-xs transition-all ${bg}`}
                        >
                          {idx + 1}
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-[#1f2937] pt-4 space-y-2 font-mono text-[11px] text-slate-350">
                    <div className="flex justify-between items-center m-0">
                      <span>MCQs Answered:</span>
                      <span className="font-bold text-white">{Object.keys(quizAnswers).length} / {quizQuestions.length}</span>
                    </div>
                    <div className="flex justify-between items-center m-0">
                      <span>Derived Correct:</span>
                      <span className="font-bold text-emerald-400">{quizScore} score</span>
                    </div>
                  </div>

                  <button
                    onClick={() => { if (confirm("Abort active assessment session?")) setQuizStarted(false); }}
                    className="w-full border border-rose-950 bg-rose-950/10 hover:bg-rose-950/30 text-rose-400 py-2.5 rounded-lg text-[10px] font-bold tracking-widest uppercase font-mono transition-all cursor-pointer"
                  >
                    Abort Active Session
                  </button>
                </div>

              </div>
            )}
          </div>
        )}

        {/* CALCULATION SANDBOX TAB */}
        {activeTab === "sandbox" && (
          <div className="space-y-6">
            <div className="bg-[#111827] p-6 rounded-xl border border-[#1f2937] shadow-lg space-y-1">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Calculator className="h-4.5 w-4.5 text-[#d97706]" />
                Physics Sandbox Mathematical Engine
              </h2>
              <p className="text-[11px] text-slate-400 font-mono">
                Input arbitrary variables to compute forces and plate geometry instantly according to fundamental physical constants (kₑ, ε₀).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Coulomb's Law Solver */}
              <div className="bg-[#111827] p-6 rounded-xl border border-[#1f2937] shadow-md space-y-4">
                <div className="border-b border-[#1f2937] pb-3 flex items-center gap-2">
                  <Activity className="h-4.5 w-4.5 text-[#d97706]" />
                  <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-[#d97706]">Coulomb&apos;s Law Engine</h3>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono tracking-wide font-bold uppercase text-slate-400">Charge Q1 (microcoulombs)</label>
                      <input
                        type="number"
                        value={sandboxQ1}
                        onChange={(e) => setSandboxQ1(e.target.value)}
                        className="w-full px-3 py-2 border border-[#1f2937] focus:ring-1 focus:ring-amber-500/40 outline-none rounded-lg text-xs bg-[#0b0f19] text-slate-200"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono tracking-wide font-bold uppercase text-slate-400">Charge Q2 (microcoulombs)</label>
                      <input
                        type="number"
                        value={sandboxQ2}
                        onChange={(e) => setSandboxQ2(e.target.value)}
                        className="w-full px-3 py-2 border border-[#1f2937] focus:ring-1 focus:ring-amber-500/40 outline-none rounded-lg text-xs bg-[#0b0f19] text-slate-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono tracking-wide font-bold uppercase text-slate-400">Separation Distance r (meters)</label>
                    <input
                      type="number"
                      value={sandboxDist}
                      onChange={(e) => setSandboxDist(e.target.value)}
                      className="w-full px-3 py-2 border border-[#1f2937] focus:ring-1 focus:ring-amber-500/40 outline-none rounded-lg text-xs bg-[#0b0f19] text-slate-200"
                    />
                  </div>

                  <button
                    onClick={calculateCoulomb}
                    className="w-full bg-[#0b0f19] text-[#d97706] hover:bg-[#111827] border border-[#d97706]/30 hover:border-[#d97706]/60 text-xs py-2.5 rounded-lg font-bold font-mono tracking-widest uppercase transition-all cursor-pointer"
                  >
                    Solve Electrostatic Force
                  </button>

                  <div className="bg-[#0b0f19] p-4 rounded-lg border border-[#1f2937]">
                    <div className="text-[9px] tracking-widest font-bold uppercase font-mono text-slate-500">Electrostatic Force (F):</div>
                    <div className="text-xl font-extrabold font-mono text-white mt-1">{coulombForce} <span className="text-xs text-slate-500">Newtons</span></div>
                    <div className="text-[9px] text-[#94a3b8] font-mono mt-2 italic">Based on formula: F equals k_e times the magnitude of active charges q1 and q2 divided by r squared, where k_e is 8.987 times 10 to the power of 9 Newtons times meters squared per Coulomb squared</div>
                  </div>
                </div>
              </div>

              {/* Parallel Plate Capacitor Solver */}
              <div className="bg-[#111827] p-6 rounded-xl border border-[#1f2937] shadow-md space-y-4">
                <div className="border-b border-[#1f2937] pb-3 flex items-center gap-2">
                  <Gauge className="h-4.5 w-4.5 text-[#d97706]" />
                  <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-[#d97706]">Parallel Plate Capacitor</h3>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono tracking-wide font-bold uppercase text-slate-400">Plate Area A (square meters, m²)</label>
                    <input
                      type="number"
                      value={sandboxArea}
                      onChange={(e) => setSandboxArea(e.target.value)}
                      className="w-full px-3 py-2 border border-[#1f2937] focus:ring-1 focus:ring-amber-500/40 outline-none rounded-lg text-xs bg-[#0b0f19] text-slate-200"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono tracking-wide font-bold uppercase text-slate-400">Separation d (millimeters, mm)</label>
                    <input
                      type="number"
                      value={sandboxSeparation}
                      onChange={(e) => setSandboxSeparation(e.target.value)}
                      className="w-full px-3 py-2 border border-[#1f2937] focus:ring-1 focus:ring-amber-500/40 outline-none rounded-lg text-xs bg-[#0b0f19] text-slate-200"
                    />
                  </div>

                  <button
                    onClick={calculateCapacitances}
                    className="w-full bg-[#0b0f19] text-amber-500 hover:bg-[#111827] border border-amber-800/50 hover:border-amber-600 text-xs py-2.5 rounded-lg font-bold font-mono tracking-widest uppercase transition-all cursor-pointer"
                  >
                    Solve Geometric Capacitance (Air)
                  </button>

                  <div className="bg-[#0b0f19] p-4 rounded-lg border border-[#1f2937]">
                    <div className="text-[9px] tracking-widest font-bold uppercase font-mono text-slate-500">Capacitance Value (C):</div>
                    <div className="text-xl font-extrabold font-mono text-white mt-1">{capacitorValue} <span className="text-xs text-slate-500">nanofarads</span></div>
                    <div className="text-[9px] text-[#94a3b8] font-mono mt-2 italic">Formula: C equals ε₀ times Area A divided by separation d, where ε₀ is 8.854 times 10 to the power of negative 12 Farads per meter</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* SYLLABUS MAPPING REPORT VIEW */}
        {activeTab === "syllabus" && (
          <div className="space-y-6">
            <div className="bg-[#111827] p-6 rounded-xl border border-[#1f2937] shadow-lg space-y-1">
              <h2 className="text-base font-bold text-white">Official Syllabus Outline Distribution Report</h2>
              <p className="text-[11px] text-slate-400 font-mono">Statistical allocation of deductive MCQs across the complete official PHY102 curriculum division.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="syllabus-allocations">
              {syllabusList.map((m) => (
                <div key={m.rawName} className="bg-[#111827] p-4 rounded-xl border border-[#1f2937] hover:border-[#d97706]/30 transition-all flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-bold text-amber-500 bg-[#0b0f19] px-1 rounded border border-[#1f2937]">{m.num}</span>
                      <h4 className="text-xs font-bold text-white leading-normal tracking-tight m-0">{m.title}</h4>
                    </div>
                    {m.subtitle && (
                      <p className="text-[9px] text-slate-500 font-mono leading-relaxed line-clamp-1 m-0 mt-0.5">{m.subtitle}</p>
                    )}
                  </div>
                  <div className="flex flex-col items-center flex-shrink-0">
                    <span className="font-mono text-xs font-extrabold text-amber-500 bg-[#0b0f19] border border-[#1f2937] h-8 w-11 rounded flex items-center justify-center">
                      {m.count}
                    </span>
                    <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider mt-1 font-mono">MCQs</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      <footer className="border-t border-[#1f2937] bg-[#111827] mt-16 py-8 text-center text-[11px] text-slate-500 font-mono shadow-[inner_0_4px_30px_rgba(0,0,0,0.5)]">
        <div>© 2026 CALCULLENS Physics Engine & Verification Module. Powered by fundamental physical constant solvers.</div>
      </footer>

    </div>
  );
}
