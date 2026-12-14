import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  Code2,
  Cpu,
  Globe,
  MessageSquare,
  FileText,
  Check,
  X,
  Sparkles,
  Layers,
} from 'lucide-react';

interface SceneProps {
  visualCue: number;
  isPlaying: boolean;
}

/* -------------------------------------------------------------------------- */
/* SCENE 01: WHAT IS INTELLIGENCE & INSIDE "LARGE LANGUAGE MODEL"?            */
/* -------------------------------------------------------------------------- */
export const WhatIsLlmScene: React.FC<SceneProps> = ({ visualCue }) => {
  const scaleBars = [
    { label: "GPT-1 · '18", value: '117M', heightPct: 16, color: '#38BDF8' },
    { label: "GPT-2 · '19", value: '1.5B', heightPct: 32, color: '#0EA5E9' },
    { label: "GPT-3 · '20", value: '175B', heightPct: 58, color: '#2563EB' },
    { label: "Frontier · '26", value: 'Trillions?', heightPct: 92, color: '#A855F7' },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="llm-intel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-5">
              <div className="text-[11px] font-mono text-sky-400 uppercase tracking-wider mb-1.5">
                What is Intelligence? · Demis Hassabis (Google DeepMind)
              </div>
              <p className="text-base sm:text-lg font-medium text-white leading-snug">
                &ldquo;Intelligence converts{' '}
                <span className="text-sky-300 font-semibold">unstructured information</span> into{' '}
                <span className="text-emerald-300 font-semibold">useful &amp; actionable knowledge</span>.&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                className="bg-slate-900/70 border border-slate-700/70 rounded-xl p-4 space-y-2"
              >
                <div className="text-xs font-mono text-slate-400">PAST · FIXED RULES</div>
                <div className="text-sm font-semibold text-slate-200">
                  Only living things learned; machines rigidly followed human-coded rules.
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 }}
                className="bg-sky-950/40 border border-sky-500/40 rounded-xl p-4 space-y-2"
              >
                <div className="text-xs font-mono text-sky-300">TODAY · MACHINE LEARNING → LLMs</div>
                <div className="text-sm font-semibold text-white">
                  Machines recognise faces, win complex games, and master human language.
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="llm-model-lang"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-5 space-y-3">
              <div className="text-xs font-mono text-sky-400">
                1. MODEL = A SYSTEM THAT LEARNS PATTERNS FROM EXAMPLES
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <div className="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm font-mono text-slate-100">
                  The sun rises in the <span className="text-sky-400 underline">___</span>
                </div>
                <ArrowRight className="w-5 h-5 text-sky-400" />
                <div className="p-2.5 rounded-xl bg-sky-500/15 border border-sky-400/50 text-sky-300 flex items-center gap-2 text-xs font-mono">
                  <Cpu className="w-4 h-4" /> Model
                </div>
                <ArrowRight className="w-5 h-5 text-emerald-400" />
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-200 font-mono text-sm font-bold"
                >
                  east
                </motion.div>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-5 space-y-3">
              <div className="text-xs font-mono text-cyan-400">
                2. LANGUAGE = THE DATA IT LEARNS FROM
              </div>
              <div className="grid grid-cols-5 gap-2.5 text-center">
                {[
                  { icon: BookOpen, label: 'Books', color: 'text-amber-300' },
                  { icon: Globe, label: 'Websites', color: 'text-sky-300' },
                  { icon: MessageSquare, label: 'Chats', color: 'text-emerald-300' },
                  { icon: FileText, label: 'Articles', color: 'text-violet-300' },
                  { icon: Code2, label: 'Code', color: 'text-rose-300' },
                ].map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 * idx }}
                    className="bg-slate-950/70 border border-slate-800 rounded-xl py-3 px-2 flex flex-col items-center gap-1.5"
                  >
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                    <span className="text-xs font-medium text-slate-200">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="llm-large-scale"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-mono text-sky-400">
                3. LARGE = MASSIVE TRAINING TEXT + BILLIONS OF PARAMETERS
              </div>
              <div className="text-xs font-mono text-slate-400">
                &ldquo;Large&rdquo; is a moving label
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-6">
              <div className="h-44 flex items-end justify-around gap-4 border-b border-slate-700 pb-2 px-4">
                {scaleBars.map((bar, idx) => (
                  <div key={bar.label} className="flex flex-col items-center gap-2 flex-1 h-full justify-end">
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.25 + idx * 0.15 }}
                      className="text-xs sm:text-sm font-mono font-bold tabular-nums"
                      style={{ color: bar.color }}
                    >
                      {bar.value}
                    </motion.span>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${bar.heightPct}%` }}
                      transition={{ duration: 0.65, delay: idx * 0.15, ease: 'easeOut' }}
                      className="w-full max-w-[78px] rounded-t-xl"
                      style={{ backgroundColor: bar.color }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-around pt-2.5 text-xs font-mono text-slate-300">
                {scaleBars.map((bar) => (
                  <span key={bar.label} className="text-center flex-1">
                    {bar.label}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-center text-xs sm:text-sm text-slate-300">
              Parameters are tiny internal numbers that adjust during training to capture language patterns.
            </p>
          </motion.div>
        )}

        {visualCue === 3 && (
          <motion.div
            key="llm-questions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="bg-sky-950/40 border border-sky-500/40 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-sky-300">CORE ENGINE · TRANSFORMER</div>
                <div className="text-lg font-bold text-white mt-0.5">
                  One Task: Predict the Next Token
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Enables fluent writing, translation, Q&amp;A, and code generation.
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-slate-950 border border-sky-400/50 font-mono text-xs text-sky-200 shrink-0">
                Numbers Only: [0.12, -0.83, ...]
              </div>
            </div>

            <div className="space-y-2.5">
              {[
                'Can AI actually understand language like humans?',
                'How does ChatGPT know which word comes next?',
                'Does AI read text like sentences — or like numbers?',
              ].map((q, idx) => (
                <motion.div
                  key={q}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 * idx }}
                  className="bg-slate-900/90 border border-slate-700 rounded-xl px-4 py-3 flex items-center gap-3 text-sm text-slate-100"
                >
                  <span className="w-6 h-6 rounded-full bg-sky-500 text-slate-950 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    ?
                  </span>
                  <span>{q}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 02: TOKENS, GRANULARITY TRADEOFF & VOCABULARY IDs                    */
/* -------------------------------------------------------------------------- */
export const TokensVocabScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [sampleMode, setSampleMode] = useState<'pizza' | 'unbelievable'>('unbelievable');

  const vocabRows = [
    { token: 'cat', id: '4921' },
    { token: 'pizza', id: '18374' },
    { token: 'ing', id: '287' },
    { token: 'Newton', id: '39120' },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="tokens-split"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="text-center text-xs font-mono text-cyan-300">
              TOKENS = SMALL CHUNKS OF TEXT (FULL WORDS OR SUB-WORD PIECES)
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-5 flex flex-col items-center gap-4">
                <div className="text-base font-bold text-white">&ldquo;I love pizza&rdquo;</div>
                <ArrowRight className="w-5 h-5 text-cyan-400 rotate-90" />
                <div className="flex items-center gap-2.5">
                  {['I', 'love', 'pizza'].map((tok, i) => (
                    <motion.div
                      key={tok}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.2 }}
                      className="px-4 py-2 rounded-xl bg-sky-600 text-white font-mono text-sm font-semibold shadow-md"
                    >
                      {tok}
                    </motion.div>
                  ))}
                </div>
                <div className="text-xs text-slate-400">Token 1 · Token 2 · Token 3 (Full words)</div>
              </div>

              <div className="bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-5 flex flex-col items-center gap-4">
                <div className="text-base font-bold text-white">&ldquo;unbelievable&rdquo;</div>
                <ArrowRight className="w-5 h-5 text-cyan-400 rotate-90" />
                <div className="flex items-center gap-2.5">
                  {['un', 'believe', 'able'].map((tok, i) => (
                    <motion.div
                      key={tok}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.25 + i * 0.2 }}
                      className="px-4 py-2 rounded-xl bg-cyan-600 text-white font-mono text-sm font-semibold shadow-md"
                    >
                      {tok}
                    </motion.div>
                  ))}
                </div>
                <div className="text-xs text-cyan-300">Sub-word chunks split meaningfully</div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="tokens-tradeoff"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-mono text-cyan-300">
                WHY TOKENS? INTERACTIVE GRANULARITY COMPARE
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setSampleMode('unbelievable')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    sampleMode === 'unbelievable'
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  unbelievable
                </button>
                <button
                  onClick={() => setSampleMode('pizza')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    sampleMode === 'pizza'
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  replaying
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-900/90 border border-rose-500/40 rounded-2xl p-4 flex flex-col justify-between gap-3">
                <div className="text-sm font-bold text-white text-center">Letters</div>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {(sampleMode === 'unbelievable'
                    ? 'unbelievable'
                    : 'replaying'
                  )
                    .split('')
                    .map((ch, idx) => (
                      <span
                        key={idx}
                        className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 font-mono text-xs flex items-center justify-center text-slate-200"
                      >
                        {ch}
                      </span>
                    ))}
                </div>
                <div className="text-center text-xs font-mono text-rose-300">
                  Too Small · Little meaning
                </div>
              </div>

              <div className="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-4 flex flex-col justify-between gap-3">
                <div className="text-sm font-bold text-white text-center">Whole Words</div>
                <div className="flex justify-center py-4">
                  <span className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 font-mono text-sm text-slate-100">
                    {sampleMode === 'unbelievable' ? 'unbelievable' : 'replaying'}
                  </span>
                </div>
                <div className="text-center text-xs font-mono text-amber-300">
                  Too Many · Fails on new words
                </div>
              </div>

              <div className="bg-emerald-950/35 border-2 border-emerald-400/70 rounded-2xl p-4 flex flex-col justify-between gap-3">
                <div className="text-sm font-bold text-emerald-300 text-center">Tokens</div>
                <div className="flex flex-wrap justify-center gap-2 py-4">
                  {(sampleMode === 'unbelievable'
                    ? ['un', 'believe', 'able']
                    : ['re', 'play', 'ing']
                  ).map((tk) => (
                    <span
                      key={tk}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-mono text-sm font-semibold"
                    >
                      {tk}
                    </span>
                  ))}
                </div>
                <div className="text-center text-xs font-mono text-emerald-300 font-semibold">
                  Just Right · Meaningful &amp; flexible
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="vocab-table"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="w-full max-w-2xl space-y-4"
          >
            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-cyan-400">FIXED VOCABULARY LOOKUP</div>
                <div className="text-sm text-slate-200">
                  Model does not see <span className="font-mono text-white font-bold">cat</span> — it
                  sees <span className="font-mono text-cyan-300 font-bold">Token #4921</span>.
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-cyan-950/60 border border-cyan-500/40 font-mono text-sm text-cyan-200">
                cat → #4921
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-2 bg-slate-950 px-5 py-2.5 text-xs font-mono text-slate-400 border-b border-slate-800">
                <span>TOKEN</span>
                <span className="text-right">VOCABULARY ID</span>
              </div>
              <div className="divide-y divide-slate-800">
                {vocabRows.map((row, idx) => (
                  <motion.div
                    key={row.token}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.14 }}
                    className="grid grid-cols-2 px-5 py-3 text-sm font-mono"
                  >
                    <span className="text-white font-semibold">{row.token}</span>
                    <span className="text-right text-cyan-300 tabular-nums">#{row.id}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 03: EMBEDDINGS, SEMANTIC MAP, CONTEXTUAL VECTORS & 3 SIZES           */
/* -------------------------------------------------------------------------- */
export const EmbeddingsSizesScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [bankSentence, setBankSentence] = useState<'river' | 'money'>('river');
  const [selectedActivity, setSelectedActivity] = useState<'doctor' | 'banana' | 'teacher'>('doctor');

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="emb-lookup"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="text-center text-xs font-mono text-violet-300">
              HOW DOES A TOKEN ID BECOME MEANING? → LEARNED EMBEDDING VECTOR
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl px-6 py-4 text-center">
                <div className="text-xs font-mono text-slate-400">Text</div>
                <div className="text-lg font-bold text-white mt-1">king</div>
              </div>
              <ArrowRight className="w-5 h-5 text-violet-400 rotate-90 sm:rotate-0" />
              <div className="bg-slate-900 border border-violet-500/40 rounded-2xl px-6 py-4 text-center">
                <div className="text-xs font-mono text-violet-300">Token ID</div>
                <div className="text-lg font-mono font-bold text-white mt-1 tabular-nums">7615</div>
              </div>
              <ArrowRight className="w-5 h-5 text-violet-400 rotate-90 sm:rotate-0" />
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 }}
                className="bg-violet-950/50 border border-violet-400/70 rounded-2xl px-6 py-4 text-center"
              >
                <div className="text-xs font-mono text-violet-200">Embedding Vector</div>
                <div className="text-sm sm:text-base font-mono font-semibold text-white mt-1 tabular-nums">
                  [0.12, -0.83, 0.55, ...]
                </div>
              </motion.div>
            </div>

            <p className="text-center text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
              Token ID #7615 is only a label. Looking up its vector gives the model a rich starting
              numerical coordinate for meaning.
            </p>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="emb-map"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
          >
            {/* 2D Vector Space SVG */}
            <div className="md:col-span-7 bg-slate-900/90 border border-slate-700 rounded-2xl p-4">
              <div className="flex items-center justify-between text-[11px] font-mono text-violet-300 mb-2">
                <span>2D SEMANTIC MAP (REAL = 1000s DIMS)</span>
                <span>king − man + woman ≈ queen</span>
              </div>
              <svg viewBox="0 0 360 220" className="w-full h-auto bg-slate-950/80 rounded-xl border border-slate-800">
                <line x1="180" y1="12" x2="180" y2="208" stroke="#334155" strokeDasharray="4 4" />
                <line x1="16" y1="110" x2="344" y2="110" stroke="#334155" strokeDasharray="4 4" />

                <text x="186" y="24" fill="#94A3B8" fontSize="10" fontFamily="monospace">male</text>
                <text x="186" y="202" fill="#94A3B8" fontSize="10" fontFamily="monospace">female</text>
                <text x="20" y="103" fill="#94A3B8" fontSize="10" fontFamily="monospace">ordinary</text>
                <text x="308" y="103" fill="#94A3B8" fontSize="10" fontFamily="monospace">royal</text>

                {/* man -> woman vector */}
                <motion.line
                  x1="100"
                  y1="56"
                  x2="100"
                  y2="164"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7 }}
                />
                {/* king -> queen vector */}
                <motion.line
                  x1="270"
                  y1="56"
                  x2="270"
                  y2="164"
                  stroke="#A78BFA"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.25 }}
                />

                {/* cat / kitten cluster */}
                <circle cx="58" cy="145" r="5" fill="#34D399" />
                <text x="35" y="136" fill="#34D399" fontSize="11" fontFamily="monospace">cat</text>
                <circle cx="72" cy="162" r="5" fill="#34D399" />
                <text x="40" y="178" fill="#34D399" fontSize="11" fontFamily="monospace">kitten</text>

                <circle cx="100" cy="54" r="6" fill="#38BDF8" />
                <text x="110" y="58" fill="#E2E8F0" fontSize="12" fontWeight="bold">man</text>

                <circle cx="100" cy="168" r="6" fill="#38BDF8" />
                <text x="110" y="172" fill="#E2E8F0" fontSize="12" fontWeight="bold">woman</text>

                <circle cx="270" cy="54" r="6" fill="#A78BFA" />
                <text x="280" y="58" fill="#E2E8F0" fontSize="12" fontWeight="bold">king</text>

                <circle cx="270" cy="168" r="6" fill="#A78BFA" />
                <text x="280" y="172" fill="#E2E8F0" fontSize="12" fontWeight="bold">queen</text>
              </svg>
            </div>

            {/* Quick Activity Selector */}
            <div className="md:col-span-5 bg-slate-900/90 border border-slate-700 rounded-2xl p-4 space-y-3">
              <div className="text-xs font-mono text-violet-300">
                ACTIVITY: SIMILAR EMBEDDINGS?
              </div>
              <div className="space-y-2">
                {[
                  { id: 'doctor' as const, label: 'doctor / hospital', similar: true },
                  { id: 'teacher' as const, label: 'teacher / classroom', similar: true },
                  { id: 'banana' as const, label: 'banana / airplane', similar: false },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedActivity(opt.id)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-left font-mono text-xs flex items-center justify-between cursor-pointer transition-colors ${
                      selectedActivity === opt.id
                        ? opt.similar
                          ? 'bg-emerald-950/50 border-emerald-400 text-emerald-200'
                          : 'bg-rose-950/50 border-rose-400 text-rose-200'
                        : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <span>[{opt.label}]</span>
                    {selectedActivity === opt.id &&
                      (opt.similar ? (
                        <span className="flex items-center gap-1 text-emerald-300">
                          <Check className="w-3.5 h-3.5" /> Close
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-rose-300">
                          <X className="w-3.5 h-3.5" /> Far apart
                        </span>
                      ))}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="emb-contextual"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-mono text-violet-300">
                STATIC → CONTEXTUAL EMBEDDING (3 STEPS)
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setBankSentence('river')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    bankSentence === 'river'
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  river bank
                </button>
                <button
                  onClick={() => setBankSentence('money')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    bankSentence === 'money'
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  money bank
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 space-y-2.5">
                <div className="text-[11px] font-mono text-rose-300">1. SAME STARTING TOKEN</div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-800 text-center font-mono text-sm font-bold text-white">
                  bank
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 font-mono text-xs text-slate-300 text-center">
                  [0.12, -0.83, 0.55, ...]
                </div>
                <div className="text-xs text-slate-400 text-center">Static vector every time</div>
              </div>

              <div className="bg-slate-900/90 border border-sky-500/40 rounded-2xl p-4 space-y-2.5">
                <div className="text-[11px] font-mono text-sky-300">2. READ SURROUNDING WORDS</div>
                <div
                  className={`rounded-xl p-3 border text-xs leading-relaxed ${
                    bankSentence === 'river'
                      ? 'bg-emerald-950/35 border-emerald-400/60 text-white'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400'
                  }`}
                >
                  1. The boy sat near the <span className="text-emerald-300 font-bold">river</span>{' '}
                  <span className="underline font-semibold">bank</span>.
                </div>
                <div
                  className={`rounded-xl p-3 border text-xs leading-relaxed ${
                    bankSentence === 'money'
                      ? 'bg-amber-950/35 border-amber-400/60 text-white'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400'
                  }`}
                >
                  2. She deposited <span className="text-amber-300 font-bold">money</span> in the{' '}
                  <span className="underline font-semibold">bank</span>.
                </div>
              </div>

              <div className="bg-slate-900/90 border border-emerald-500/40 rounded-2xl p-4 space-y-3 flex flex-col justify-between">
                <div className="text-[11px] font-mono text-emerald-300">3. UPDATED MEANING</div>
                <motion.div
                  key={bankSentence}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`rounded-xl p-4 border text-center space-y-1.5 ${
                    bankSentence === 'river'
                      ? 'bg-emerald-950/40 border-emerald-400'
                      : 'bg-amber-950/40 border-amber-400'
                  }`}
                >
                  <div className="text-sm font-bold text-white">
                    {bankSentence === 'river' ? 'River Bank (Geography)' : 'Money Bank (Finance)'}
                  </div>
                  <div className="text-xs font-mono text-slate-300">
                    {bankSentence === 'river'
                      ? '[0.41, 0.72, -0.18, ...]'
                      : '[-0.64, 0.29, 0.91, ...]'}
                  </div>
                </motion.div>
                <div className="text-[11px] text-slate-300 text-center">
                  Context shifts the vector coordinate dynamically.
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 3 && (
          <motion.div
            key="emb-three-sizes"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-3"
          >
            <div className="text-xs font-mono text-violet-300">
              ONE MODEL, THREE DIFFERENT &ldquo;SIZES&rdquo;
            </div>

            <div className="space-y-3">
              {[
                {
                  title: 'Vocabulary Size',
                  desc: 'Distinct tokens in tokenizer',
                  stats: '32,000 (Llama 2) · 50,257 (GPT-2) · ~100k (GPT-4) · 128,256 (Llama 3)',
                  color: 'text-sky-300 border-sky-500/40',
                },
                {
                  title: 'Context Length (Context Window)',
                  desc: 'Max tokens in a single pass (input + output shared)',
                  stats: '1,024 (GPT-2) · 8k–200k (Modern) · up to 1M+ tokens',
                  color: 'text-emerald-300 border-emerald-500/40',
                },
                {
                  title: 'Embedding Length',
                  desc: 'Number of values inside each token’s vector',
                  stats: '512 (Transformer) · 768 (BERT) · 4,096 (Llama-2-7B) · 12,288 (GPT-3)',
                  color: 'text-violet-300 border-violet-500/40',
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.16 }}
                  className={`bg-slate-900/90 border rounded-xl p-4 ${item.color}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-white">{item.title}</span>
                    <span className="text-xs text-slate-400">{item.desc}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-mono mt-1.5 tabular-nums">{item.stats}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 04: LONG-RANGE BOTTLENECK & SELF-ATTENTION                           */
/* -------------------------------------------------------------------------- */
export const BottleneckAttentionScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [focusWord, setFocusWord] = useState<'it' | 'tired'>('it');

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="attn-distance"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="bg-emerald-950/35 border border-emerald-500/40 rounded-2xl p-5 space-y-2">
              <div className="text-xs font-mono text-emerald-300">EASY · CLUE IS NEARBY</div>
              <div className="text-base sm:text-lg font-medium text-white">
                The clouds are in the{' '}
                <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/25 border border-emerald-400 font-mono text-emerald-200 font-bold">
                  sky
                </span>
              </div>
            </div>

            <div className="bg-amber-950/30 border border-amber-500/45 rounded-2xl p-5 space-y-3">
              <div className="text-xs font-mono text-amber-300">HARD · CLUE IS FAR AWAY</div>
              <div className="text-base sm:text-lg font-medium text-white leading-relaxed">
                I grew up in <span className="text-amber-300 font-bold underline">France</span>, and
                after many years abroad, I still speak fluent{' '}
                <span className="px-2.5 py-0.5 rounded-lg bg-rose-500/20 border border-rose-400 font-mono text-rose-200">
                  ___
                </span>
              </div>
              <svg viewBox="0 0 500 46" className="w-full h-10">
                <motion.path
                  d="M 88 8 Q 260 44 452 10"
                  fill="none"
                  stroke="#F87171"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9 }}
                />
                <text x="250" y="42" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontFamily="monospace">
                  Reach back this far and the signal weakens
                </text>
              </svg>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="attn-rnn-squeeze"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="text-xs font-mono text-amber-300">
              OLD SEQUENTIAL MODELS (RNNs) · ONE SMALL MEMORY BOTTLENECK
            </div>

            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-5 space-y-4">
              <div className="grid grid-cols-7 gap-2 text-center">
                {[
                  { w: 'I', fill: 15, lost: true },
                  { w: 'grew', fill: 30, lost: true },
                  { w: 'up', fill: 45, lost: true },
                  { w: 'France', fill: 70, highlight: true },
                  { w: '...', fill: 85, lost: false },
                  { w: 'fluent', fill: 95, lost: false },
                  { w: '___', fill: 100, squeeze: true },
                ].map((step, i) => (
                  <motion.div
                    key={step.w}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.12 }}
                    className="space-y-2"
                  >
                    <div
                      className={`py-2 px-1 rounded-lg border text-xs font-mono font-semibold truncate ${
                        step.highlight
                          ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                          : 'bg-slate-800 border-slate-700 text-slate-200'
                      }`}
                    >
                      {step.w}
                    </div>
                    <div className="h-14 rounded-lg bg-slate-950 border border-slate-800 p-1.5 flex flex-col justify-end">
                      <div
                        className={`w-full rounded ${
                          step.squeeze ? 'bg-rose-500/70' : 'bg-sky-500/70'
                        }`}
                        style={{ height: `${step.fill}%` }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs font-mono pt-1">
                <span className="text-slate-400">Memory (one small state left → right)</span>
                <span className="text-rose-300 font-semibold">
                  Old clues like &ldquo;France&rdquo; get squeezed out!
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="attn-self-arcs"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-mono text-amber-300">
                SELF-ATTENTION · EVERY WORD LOOKS AT EVERY OTHER WORD AT ONCE
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setFocusWord('it')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    focusWord === 'it'
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  Focus: &ldquo;it&rdquo;
                </button>
                <button
                  onClick={() => setFocusWord('tired')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    focusWord === 'tired'
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  Focus: &ldquo;tired&rdquo;
                </button>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-5">
              <svg viewBox="0 0 640 210" className="w-full h-auto">
                {/* High relevance arc */}
                <motion.path
                  key={focusWord}
                  d={
                    focusWord === 'it'
                      ? 'M 435 112 Q 275 18 110 112'
                      : 'M 575 112 Q 345 14 110 112'
                  }
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7 }}
                />
                {/* Weak arc to street */}
                <path
                  d={
                    focusWord === 'it'
                      ? 'M 435 112 Q 360 66 290 112'
                      : 'M 575 112 Q 505 72 435 112'
                  }
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />
                <text x="275" y="42" textAnchor="middle" fill="#38BDF8" fontSize="12" fontFamily="monospace" fontWeight="bold">
                  HIGH RELEVANCE ({focusWord} → animal)
                </text>

                {/* Token Boxes */}
                {[
                  { x: 40, w: 46, t: 'The' },
                  { x: 92, w: 68, t: 'animal', hi: true },
                  { x: 166, w: 58, t: "didn't" },
                  { x: 230, w: 48, t: 'cross' },
                  { x: 284, w: 62, t: 'street' },
                  { x: 352, w: 66, t: 'because' },
                  { x: 424, w: 30, t: 'it', focus: focusWord === 'it' },
                  { x: 460, w: 44, t: 'was' },
                  { x: 510, w: 38, t: 'too' },
                  { x: 554, w: 56, t: 'tired.', focus: focusWord === 'tired' },
                ].map((tok) => (
                  <g key={tok.t}>
                    <rect
                      x={tok.x}
                      y="118"
                      width={tok.w}
                      height="34"
                      rx="8"
                      fill={tok.hi || tok.focus ? '#0C4A6E' : '#1E293B'}
                      stroke={tok.hi ? '#38BDF8' : tok.focus ? '#F43F5E' : '#334155'}
                      strokeWidth={tok.hi || tok.focus ? '2' : '1'}
                    />
                    <text
                      x={tok.x + tok.w / 2}
                      y="139"
                      textAnchor="middle"
                      fill="#F8FAFC"
                      fontSize="12"
                      fontFamily="sans-serif"
                      fontWeight={tok.hi || tok.focus ? '700' : '400'}
                    >
                      {tok.t}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="text-center text-xs sm:text-sm text-slate-300 mt-1">
                &ldquo;it&rdquo; = <span className="text-sky-300 font-bold">animal</span> — Attention
                lets AI focus on what matters most, regardless of word distance.
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 3 && (
          <motion.div
            key="attn-without-vs-with"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <div className="bg-rose-950/30 border border-rose-500/40 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-rose-300">
                <X className="w-4 h-4" /> WITHOUT ATTENTION
              </div>
              <ul className="space-y-2 text-sm text-slate-200">
                <li>• Struggles with long text</li>
                <li>• Context relationships weaken</li>
                <li>• Meaning becomes unstable</li>
                <li>• Long-range dependencies fail</li>
              </ul>
            </div>

            <div className="bg-emerald-950/35 border border-emerald-500/50 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                <Check className="w-4 h-4" /> WITH SELF-ATTENTION
              </div>
              <ul className="space-y-2 text-sm text-slate-100">
                <li>• Understands context dynamically</li>
                <li>• Handles long-range dependencies</li>
                <li>• Improves reasoning &amp; translation</li>
                <li>• Powers ChatGPT, Claude, Gemini</li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 05: AUTO-REGRESSIVE (GPT) VS MASKED (BERT) STYLES                    */
/* -------------------------------------------------------------------------- */
export const ModelingStylesScene: React.FC<SceneProps> = ({ visualCue }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="style-setup"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5 text-center"
          >
            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-6 space-y-3">
              <div className="text-xs font-mono text-emerald-300">
                THE CORE TRAINING OBJECTIVE
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white">
                &ldquo;Predict the hidden text.&rdquo;
              </div>
              <p className="text-sm text-slate-300 max-w-xl mx-auto">
                <span className="text-emerald-300 font-semibold">Which text you hide</span> creates two
                completely different kinds of models — and decides what each excels at.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-left">
              <div className="bg-slate-900/70 border border-sky-500/40 rounded-xl p-4">
                <div className="text-xs font-mono text-sky-300">HIDE THE NEXT WORD</div>
                <div className="text-sm font-semibold text-white mt-1">
                  Auto-Regressive (GPT-style)
                </div>
              </div>
              <div className="bg-slate-900/70 border border-emerald-500/40 rounded-xl p-4">
                <div className="text-xs font-mono text-emerald-300">HIDE A MIDDLE WORD</div>
                <div className="text-sm font-semibold text-white mt-1">
                  Masked Model (BERT-style)
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="style-gpt"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-2xl bg-slate-900/90 border-2 border-sky-500/50 rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-white">Auto-Regressive = Writes Forward</span>
              <span className="font-mono text-xs text-sky-300">GPT-style</span>
            </div>
            <p className="text-sm text-slate-300">
              Predicts the next token using <span className="text-white font-semibold">only words before it</span>.
            </p>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5 font-mono text-sm">
              <div>
                The Eiffel Tower is in <span className="text-sky-400 font-bold">Paris</span>
              </div>
              <div>
                I love pizza because it is <span className="text-sky-400 font-bold">→ tasty</span>
              </div>
            </div>
            <div className="text-xs font-mono text-emerald-300">
              BEST FOR: Chatbots · Stories · Answers · Code Generation
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="style-compare"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/90 border border-sky-500/40 rounded-2xl p-5 space-y-3">
                <div className="text-sm font-bold text-sky-300">Auto-Regressive (GPT-style)</div>
                <div className="text-xs text-slate-300">Generates text forward left → right.</div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-slate-100">
                  I love pizza because it is <span className="text-sky-300">→ tasty</span>
                </div>
                <div className="text-xs text-slate-400">Chatbots, stories, answers, code</div>
              </div>

              <div className="bg-slate-900/90 border-2 border-emerald-400/60 rounded-2xl p-5 space-y-3">
                <div className="text-sm font-bold text-emerald-300">Masked (BERT-style)</div>
                <div className="text-xs text-slate-300">Uses words on both sides to understand context.</div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-slate-100">
                  I love <span className="text-emerald-300 font-bold">[MASK]</span> because it is tasty
                </div>
                <div className="text-xs text-emerald-200">Search, classification, sentiment, matching</div>
              </div>
            </div>
            <div className="text-center text-xs sm:text-sm font-medium text-slate-300">
              Task decides the training style.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 06: TRANSFORMER ARCHITECTURE & POSITIONAL ENCODING STACK             */
/* -------------------------------------------------------------------------- */
export const TransformerStackScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [swapped, setSwapped] = useState(false);

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="tf-2017"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="text-center">
              <div className="text-xs font-mono text-blue-300">
                VASWANI ET AL., 2017 · &ldquo;ATTENTION IS ALL YOU NEED&rdquo;
              </div>
              <div className="text-sm text-slate-300 mt-1">
                Transformers changed AI the way smartphones changed computing.
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-rose-950/25 border border-rose-500/40 rounded-2xl p-4 space-y-2">
                <div className="text-xs font-mono font-bold text-rose-300">BEFORE · RNNs</div>
                <ul className="text-xs sm:text-sm text-slate-200 space-y-1.5">
                  <li>• Slow sequential (word by word)</li>
                  <li>• Weak memory over long text</li>
                  <li>• Hard &amp; expensive to scale</li>
                </ul>
              </div>

              <div className="bg-emerald-950/30 border border-emerald-500/50 rounded-2xl p-4 space-y-2">
                <div className="text-xs font-mono font-bold text-emerald-300">TRANSFORMERS</div>
                <ul className="text-xs sm:text-sm text-slate-100 space-y-1.5">
                  <li>• Parallel processing (all words at once)</li>
                  <li>• Scalable to billions of parameters</li>
                  <li>• Strong, stable long-range context</li>
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="tf-pos-enc"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-mono text-blue-300">
                POSITIONAL ENCODING · GIVING PARALLEL AI A SENSE OF ORDER
              </div>
              <button
                onClick={() => setSwapped((s) => !s)}
                className="px-3 py-1 rounded-lg bg-blue-500/20 border border-blue-400 text-blue-200 text-xs font-mono cursor-pointer"
              >
                Swap Word Order
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-11 items-center gap-3">
              <div className="sm:col-span-5 bg-slate-900/90 border border-slate-700 rounded-2xl p-5 text-center space-y-2">
                <div className="text-lg font-bold text-white">
                  {swapped ? 'Man bites dog' : 'Dog bites man'}
                </div>
                <div className="flex justify-center gap-1.5 font-mono text-[11px] text-sky-300">
                  <span className="px-2 py-0.5 bg-slate-800 rounded">Pos 1</span>
                  <span className="px-2 py-0.5 bg-slate-800 rounded">Pos 2</span>
                  <span className="px-2 py-0.5 bg-slate-800 rounded">Pos 3</span>
                </div>
              </div>

              <div className="sm:col-span-1 text-center text-2xl font-bold text-rose-400">≠</div>

              <div className="sm:col-span-5 bg-slate-900/90 border border-slate-700 rounded-2xl p-5 text-center space-y-2">
                <div className="text-lg font-bold text-white">
                  {swapped ? 'Dog bites man' : 'Man bites dog'}
                </div>
                <div className="flex justify-center gap-1.5 font-mono text-[11px] text-amber-300">
                  <span className="px-2 py-0.5 bg-slate-800 rounded">Pos 1</span>
                  <span className="px-2 py-0.5 bg-slate-800 rounded">Pos 2</span>
                  <span className="px-2 py-0.5 bg-slate-800 rounded">Pos 3</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-blue-500/40 rounded-xl p-4 text-center text-sm text-slate-100">
              Same words, opposite meaning.{' '}
              <span className="text-sky-300 font-semibold">Embeddings give meaning</span> —{' '}
              <span className="text-amber-300 font-semibold">Positional Encoding gives sequence</span>.
            </div>
          </motion.div>
        )}

        {(visualCue === 2 || visualCue === 3) && (
          <motion.div
            key={`tf-stack-${visualCue}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full max-w-3xl flex flex-col items-center gap-2.5"
          >
            {visualCue === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-1.5"
              >
                <div className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-mono text-sm font-bold flex items-center gap-2 shadow-lg">
                  <Sparkles className="w-4 h-4" /> pizza
                </div>
                <ArrowUp className="w-4 h-4 text-emerald-400" />
                <div className="px-6 py-2 rounded-xl bg-emerald-950/60 border border-emerald-400/60 text-xs font-mono text-emerald-200">
                  Next Token Prediction Head
                </div>
                <ArrowUp className="w-4 h-4 text-emerald-400" />
              </motion.div>
            )}

            <div className="w-full max-w-xl bg-slate-900/80 border border-dashed border-slate-600 rounded-2xl p-3.5 space-y-2 relative">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-400" /> MULTIPLE TRANSFORMER LAYERS
                </span>
                <span className="text-emerald-300">
                  {visualCue === 3 ? 'Meaning becomes richer each layer' : 'Processing in parallel'}
                </span>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-blue-950/50 border border-blue-400/50 rounded-xl py-2.5 px-4 text-center"
              >
                <div className="text-xs font-bold text-white">Layer 2</div>
                <div className="text-[11px] font-mono text-blue-200">
                  self-attention + feed-forward
                </div>
              </motion.div>

              <div className="flex justify-center">
                <ArrowUp className="w-4 h-4 text-blue-400" />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-blue-950/40 border border-blue-500/40 rounded-xl py-2.5 px-4 text-center"
              >
                <div className="text-xs font-bold text-white">Layer 1</div>
                <div className="text-[11px] font-mono text-blue-200">
                  self-attention + feed-forward
                </div>
              </motion.div>
            </div>

            <ArrowUp className="w-4 h-4 text-slate-400" />

            <div className="w-full max-w-xl bg-slate-900 border border-slate-700 rounded-xl py-2 px-4 text-center text-xs font-mono text-slate-200">
              Token Embeddings + Positional Encoding
            </div>

            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-slate-400">Input Tokens:</span>
              <span className="px-3.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white">
                I
              </span>
              <span className="px-3.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white">
                love
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
