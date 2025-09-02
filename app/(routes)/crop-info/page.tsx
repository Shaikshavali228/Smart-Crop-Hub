// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// /** ===== Types ===== */
// type Step = {
//   step: number;
//   title: string;
//   animation_cue: string;
//   narration: string;
//   action_keywords: string[];
//   durationSec: number;
//   tip?: string;
// };

// type Guide = {
//   crop_name: string;
//   animation_script: Step[];
//   final_message: string;
// };

// /** ===== Helpers ===== */
// const keywordKind = (words: string[]) => {
//   const s = (words || []).join(" ").toLowerCase();
//   if (/(plough|plow|till|prepare|level|bed)/.test(s)) return "prepare";
//   if (/(sow|seed|transplant|nursery)/.test(s)) return "sow";
//   if (/(irrigat|water|flood|puddle|mulch)/.test(s)) return "irrigate";
//   if (/(fertiliz|manure|compost|nutrient|npk)/.test(s)) return "fertilize";
//   if (/(weed|intercult|hoe|mulch)/.test(s)) return "weed";
//   if (/(spray|pesticide|fungicide|insecticide|scout)/.test(s)) return "spray";
//   if (/(harvest|cut|sickle|combine|pick)/.test(s)) return "harvest";
//   if (/(thresh|dry|winnow|store|cure)/.test(s)) return "dry";
//   return "general";
// };

// const kindToEmoji: Record<string, string> = {
//   prepare: "🧑‍🌾🪓",
//   sow: "🧑‍🌾🌱",
//   irrigate: "🧑‍🌾💧",
//   fertilize: "🧑‍🌾🧪",
//   weed: "🧑‍🌾🪴",
//   spray: "🧑‍🌾🧴",
//   harvest: "🧑‍🌾🌾",
//   dry: "🧑‍🌾☀️",
//   general: "🧑‍🌾",
// };

// const langCode = (v: string) =>
//   v === "hi" ? "hi-IN" : v === "te" ? "te-IN" : v === "ta" ? "ta-IN" : "en-IN";

// /** ===== Animated Farmer Visual ===== */
// function FarmerAnimation({ kind }: { kind: string }) {
//   const tool = kindToEmoji[kind] || kindToEmoji.general;
//   const motionAnim =
//     kind === "prepare" || kind === "weed"
//       ? { y: [0, -8, 0] }
//       : kind === "sow"
//       ? { rotate: [0, -8, 8, 0] }
//       : kind === "irrigate"
//       ? { y: [0, -6, 0], scale: [1, 1.02, 1] }
//       : kind === "spray"
//       ? { x: [0, 8, -8, 0] }
//       : kind === "fertilize"
//       ? { scale: [1, 1.05, 1] }
//       : kind === "harvest" || kind === "dry"
//       ? { y: [0, -4, 0], rotate: [0, 2, -2, 0] }
//       : { y: [0, -4, 0] };

//   return (
//     <div className="relative w-full aspect-video bg-gradient-to-b from-green-100 to-emerald-100 rounded-2xl shadow-inner flex items-center justify-center overflow-hidden">
//       <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-amber-200 to-amber-100" />
//       <AnimatePresence>
//         {["sow", "irrigate", "fertilize", "weed", "harvest"].includes(kind) && (
//           <motion.div
//             key={kind}
//             initial={{ height: 8 }}
//             animate={{ height: kind === "harvest" ? 72 : 48 }}
//             transition={{ duration: 0.8 }}
//             className="absolute bottom-16 w-1 rounded-t bg-green-600"
//           />
//         )}
//       </AnimatePresence>
//       <motion.div
//         className="text-7xl select-none"
//         animate={motionAnim}
//         transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
//       >
//         {tool}
//       </motion.div>
//     </div>
//   );
// }

// /** ===== Main Page ===== */
// export default function Page() {
//   const [crop, setCrop] = useState("");
//   const [language, setLanguage] = useState<"en" | "hi" | "te" | "ta">("en");
//   const [guide, setGuide] = useState<Guide | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string>("");
//   const [current, setCurrent] = useState(0);
//   const [autoPlay, setAutoPlay] = useState(true);
//   const [narrate, setNarrate] = useState(true);

//   const steps = guide?.animation_script ?? [];
//   const currentStep = steps[current];
//   const currentKind = currentStep ? keywordKind(currentStep.action_keywords) : "general";

//   /** Speech Recognition */
//   const handleVoice = () => {
//     const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
//     if (!SR) {
//       alert("Speech recognition not supported in this browser.");
//       return;
//     }
//     const recog = new SR();
//     recog.lang = langCode(language);
//     recog.onresult = (e: any) => setCrop(e.results[0][0].transcript);
//     recog.start();
//   };

//   /** Text-to-Speech */
//   const speak = (text: string) => {
//     if (!narrate || !text) return;
//     const synth = window.speechSynthesis;
//     if (!synth) return;
//     synth.cancel();
//     const u = new SpeechSynthesisUtterance(text);
//     u.lang = langCode(language);
//     u.rate = 0.95;
//     synth.speak(u);
//   };

//   useEffect(() => {
//     if (currentStep?.narration) speak(currentStep.narration);
//   }, [current, currentStep?.narration, language]);

//   /** Autoplay steps */
//   useEffect(() => {
//     if (!autoPlay || !currentStep) return;
//     const t = setTimeout(() => {
//       setCurrent((i) => (i + 1 < steps.length ? i + 1 : i));
//     }, Math.max(2, currentStep.durationSec) * 1000);
//     return () => clearTimeout(t);
//   }, [autoPlay, currentStep, steps.length]);

//   /** Load guide from API */
//   const loadGuide = async () => {
//     if (!crop.trim()) {
//       setError("Please enter a crop name.");
//       return;
//     }
//     setLoading(true);
//     setError("");
//     setGuide(null);
//     setCurrent(0);
//     try {
//       const res = await fetch("/api/crop-info", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ crop, language }),
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data?.error || "Failed to fetch guide.");
//       setGuide(data as Guide);
//       setAutoPlay(true);
//       setCurrent(0);
//     } catch (e: any) {
//       setError(e?.message || "Error fetching guide.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const progress = useMemo(
//     () => (steps.length ? ((current + 1) / steps.length) * 100 : 0),
//     [current, steps.length]
//   );

//   return (
//     <div className="min-h-screen p-4 bg-white">
//       <div className="max-w-6xl mx-auto">
//         <h1 className="text-3xl font-bold mb-4">🌾 Virtual Farm Guide</h1>

//         <div className="flex flex-wrap gap-2 items-center mb-4">
//           <input
//             className="flex-1 min-w-[220px] border px-3 py-2 rounded"
//             placeholder="Type crop name"
//             value={crop}
//             onChange={(e) => setCrop(e.target.value)}
//           />
//           <button onClick={handleVoice} className="px-3 py-2 bg-yellow-100 rounded">
//             🎤 Speak
//           </button>
//           <button onClick={loadGuide} className="px-3 py-2 bg-emerald-600 text-white rounded">
//             Generate Steps
//           </button>
//           <select
//             value={language}
//             onChange={(e) => setLanguage(e.target.value as any)}
//             className="border px-2 py-2 rounded"
//           >
//             <option value="en">English</option>
//             <option value="hi">Hindi</option>
//             <option value="te">Telugu</option>
//             <option value="ta">Tamil</option>
//           </select>
//           <label className="flex items-center gap-1">
//             <input type="checkbox" checked={autoPlay} onChange={(e) => setAutoPlay(e.target.checked)} /> Autoplay
//           </label>
//           <label className="flex items-center gap-1">
//             <input type="checkbox" checked={narrate} onChange={(e) => setNarrate(e.target.checked)} /> Narrate
//           </label>
//         </div>

//         {loading && <p>Generating…</p>}
//         {error && <p className="text-red-600">{error}</p>}

//         {(guide && steps.length > 0) && (
//           <div className="grid md:grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <FarmerAnimation kind={currentKind} />
//               <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
//                 <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
//               </div>
//               <div className="flex justify-between items-center">
//                 <button
//                   onClick={() => setCurrent((i) => Math.max(0, i - 1))}
//                   className="px-2 py-1 border rounded"
//                 >
//                   ◀ Prev
//                 </button>
//                 <span>Step {current + 1}/{steps.length}</span>
//                 <button
//                   onClick={() => setCurrent((i) => Math.min(i + 1, steps.length - 1))}
//                   className="px-2 py-1 border rounded"
//                 >
//                   Next ▶
//                 </button>
//               </div>
//             </div>

//             <div className="space-y-2">
//               <div className="p-3 border rounded">
//                 <h2 className="font-semibold">{guide.crop_name} — {currentStep?.title}</h2>
//                 <p className="text-gray-700">{currentStep?.narration}</p>
//                 {currentStep?.tip && <p className="text-sm text-emerald-700 mt-1">💡 {currentStep.tip}</p>}
//                 <p className="text-sm text-gray-600 mt-2">🎬 {currentStep?.animation_cue}</p>
//                 <p className="text-sm text-gray-500">
//                   Actions: {(currentStep?.action_keywords || []).join(", ")}
//                 </p>
//                 <p className="text-sm text-gray-500">Duration: {currentStep?.durationSec}s</p>
//               </div>

//               <ol className="border rounded divide-y">
//                 {steps.map((s, idx) => (
//                   <li
//                     key={s.step}
//                     className={`p-2 cursor-pointer ${idx === current ? "bg-emerald-50" : ""}`}
//                     onClick={() => setCurrent(idx)}
//                   >
//                     <div className="flex justify-between items-center">
//                       <span>{s.step < 10 ? `0${s.step}` : s.step}</span>
//                       <span className="font-medium">{s.title}</span>
//                       <span>{kindToEmoji[keywordKind(s.action_keywords || [])]}</span>
//                     </div>
//                   </li>
//                 ))}
//               </ol>

//               {guide?.final_message && (
//                 <div className="p-3 border rounded bg-emerald-50">
//                   <p className="font-semibold">{guide.final_message}</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/** ===== Types ===== */
type Step = {
  step: number;
  title: string;
  animation_cue: string;
  narration: string;
  action_keywords: string[];
  durationSec: number;
  tip?: string;
};

type Guide = {
  crop_name: string;
  animation_script: Step[];
  final_message: string;
};

/** ===== Helpers ===== */
const keywordKind = (words: string[]) => {
  const s = (words || []).join(" ").toLowerCase();
  if (/(plough|plow|till|prepare|level|bed)/.test(s)) return "prepare";
  if (/(sow|seed|transplant|nursery)/.test(s)) return "sow";
  if (/(irrigat|water|flood|puddle|mulch)/.test(s)) return "irrigate";
  if (/(fertiliz|manure|compost|nutrient|npk)/.test(s)) return "fertilize";
  if (/(weed|intercult|hoe|mulch)/.test(s)) return "weed";
  if (/(spray|pesticide|fungicide|insecticide|scout)/.test(s)) return "spray";
  if (/(harvest|cut|sickle|combine|pick)/.test(s)) return "harvest";
  if (/(thresh|dry|winnow|store|cure)/.test(s)) return "dry";
  return "general";
};

const kindToEmoji: Record<string, string> = {
  prepare: "🧑‍🌾🪓",
  sow: "🧑‍🌾🌱",
  irrigate: "🧑‍🌾💧",
  fertilize: "🧑‍🌾🧪",
  weed: "🧑‍🌾🪴",
  spray: "🧑‍🌾🧴",
  harvest: "🧑‍🌾🌾",
  dry: "🧑‍🌾☀️",
  general: "🧑‍🌾",
};

const langCode = (v: string) =>
  v === "hi" ? "hi-IN" : v === "te" ? "te-IN" : v === "ta" ? "ta-IN" : "en-IN";

/** ===== Animated Farmer Visual ===== */
function FarmerAnimation({ kind }: { kind: string }) {
  const tool = kindToEmoji[kind] || kindToEmoji.general;
  const motionAnim =
    kind === "prepare" || kind === "weed"
      ? { y: [0, -8, 0] }
      : kind === "sow"
      ? { rotate: [0, -8, 8, 0] }
      : kind === "irrigate"
      ? { y: [0, -6, 0], scale: [1, 1.02, 1] }
      : kind === "spray"
      ? { x: [0, 8, -8, 0] }
      : kind === "fertilize"
      ? { scale: [1, 1.05, 1] }
      : kind === "harvest" || kind === "dry"
      ? { y: [0, -4, 0], rotate: [0, 2, -2, 0] }
      : { y: [0, -4, 0] };

  return (
    <div className="relative w-full aspect-video bg-gradient-to-b from-green-100 to-emerald-100 rounded-2xl shadow-inner flex items-center justify-center overflow-hidden">
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-amber-200 to-amber-100" />
      <AnimatePresence>
        {["sow", "irrigate", "fertilize", "weed", "harvest"].includes(kind) && (
          <motion.div
            key={kind}
            initial={{ height: 8 }}
            animate={{ height: kind === "harvest" ? 72 : 48 }}
            transition={{ duration: 0.8 }}
            className="absolute bottom-16 w-1 rounded-t bg-green-600"
          />
        )}
      </AnimatePresence>
      <motion.div
        className="text-7xl select-none"
        animate={motionAnim}
        transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
      >
        {tool}
      </motion.div>
    </div>
  );
}

/** ===== Main Page ===== */
export default function Page() {
  const [crop, setCrop] = useState("");
  const [language, setLanguage] = useState<"en" | "hi" | "te" | "ta">("en");
  const [guide, setGuide] = useState<Guide | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [narrate, setNarrate] = useState(true);

  const steps = guide?.animation_script ?? [];
  const currentStep = steps[current];
  const currentKind = currentStep ? keywordKind(currentStep.action_keywords) : "general";

  /** Speech Recognition */
  const handleVoice = () => {
    const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    const recog = new SR();
    recog.lang = langCode(language);
    recog.onresult = (e: any) => setCrop(e.results[0][0].transcript);
    recog.start();
  };

  /** Text-to-Speech */
  const speak = (text: string) => {
    if (!narrate || !text) return;
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = langCode(language);
    u.rate = 0.95;
    synth.speak(u);
  };

  useEffect(() => {
    if (currentStep?.narration) speak(currentStep.narration);
  }, [current, currentStep?.narration, language]);

  /** Autoplay steps */
  useEffect(() => {
    if (!autoPlay || !currentStep) return;
    const t = setTimeout(() => {
      setCurrent((i) => (i + 1 < steps.length ? i + 1 : i));
    }, Math.max(2, currentStep.durationSec) * 1000);
    return () => clearTimeout(t);
  }, [autoPlay, currentStep, steps.length]);

  /** Load guide from API */
  const loadGuide = async () => {
    if (!crop.trim()) {
      setError("Please enter a crop name.");
      return;
    }
    setLoading(true);
    setError("");
    setGuide(null);
    setCurrent(0);
    try {
      const res = await fetch("/api/crop-info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ crop, language }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to fetch guide.");
      setGuide(data as Guide);
      setAutoPlay(true);
      setCurrent(0);
    } catch (e: any) {
      setError(e?.message || "Error fetching guide.");
    } finally {
      setLoading(false);
    }
  };

  const progress = useMemo(
    () => (steps.length ? ((current + 1) / steps.length) * 100 : 0),
    [current, steps.length]
  );

  return (
    <div className="min-h-screen p-4 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* ===== New Heading & Quote Section ===== */}
        <div className="text-center my-8">
          <h1 className="text-4xl font-extrabold text-emerald-700">
            🌾 Virtual AI Farm Guide
          </h1>
          <p className="text-lg italic text-gray-600 mt-2">
            “Sow with knowledge, grow with care, harvest with wisdom.”
          </p>
        </div>

        <div className="flex flex-wrap gap-2 items-center mb-4">
          <input
            className="flex-1 min-w-[220px] border px-3 py-2 rounded"
            placeholder="Type crop name"
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
          />
          <button onClick={handleVoice} className="px-3 py-2 bg-yellow-100 rounded">
            🎤 Speak
          </button>
          <button onClick={loadGuide} className="px-3 py-2 bg-emerald-600 text-white rounded">
            Generate Steps
          </button>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="border px-2 py-2 rounded"
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="te">Telugu</option>
            <option value="ta">Tamil</option>
          </select>
          <label className="flex items-center gap-1">
            <input type="checkbox" checked={autoPlay} onChange={(e) => setAutoPlay(e.target.checked)} /> Autoplay
          </label>
          <label className="flex items-center gap-1">
            <input type="checkbox" checked={narrate} onChange={(e) => setNarrate(e.target.checked)} /> Narrate
          </label>
        </div>

        {loading && <p>Generating…</p>}
        {error && <p className="text-red-600">{error}</p>}

        {(guide && steps.length > 0) && (
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <FarmerAnimation kind={currentKind} />
              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
              </div>
              <div className="flex justify-between items-center">
                <button
                  onClick={() => setCurrent((i) => Math.max(0, i - 1))}
                  className="px-2 py-1 border rounded"
                >
                  ◀ Prev
                </button>
                <span>Step {current + 1}/{steps.length}</span>
                <button
                  onClick={() => setCurrent((i) => Math.min(i + 1, steps.length - 1))}
                  className="px-2 py-1 border rounded"
                >
                  Next ▶
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="p-3 border rounded">
                <h2 className="font-semibold">{guide.crop_name} — {currentStep?.title}</h2>
                <p className="text-gray-700">{currentStep?.narration}</p>
                {currentStep?.tip && <p className="text-sm text-emerald-700 mt-1">💡 {currentStep.tip}</p>}
                <p className="text-sm text-gray-600 mt-2">🎬 {currentStep?.animation_cue}</p>
                <p className="text-sm text-gray-500">
                  Actions: {(currentStep?.action_keywords || []).join(", ")}
                </p>
                <p className="text-sm text-gray-500">Duration: {currentStep?.durationSec}s</p>
              </div>

              <ol className="border rounded divide-y">
                {steps.map((s, idx) => (
                  <li
                    key={s.step}
                    className={`p-2 cursor-pointer ${idx === current ? "bg-emerald-50" : ""}`}
                    onClick={() => setCurrent(idx)}
                  >
                    <div className="flex justify-between items-center">
                      <span>{s.step < 10 ? `0${s.step}` : s.step}</span>
                      <span className="font-medium">{s.title}</span>
                      <span>{kindToEmoji[keywordKind(s.action_keywords || [])]}</span>
                    </div>
                  </li>
                ))}
              </ol>

              {guide?.final_message && (
                <div className="p-3 border rounded bg-emerald-50">
                  <p className="font-semibold">{guide.final_message}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
