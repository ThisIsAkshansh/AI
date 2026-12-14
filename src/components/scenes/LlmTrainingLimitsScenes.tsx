import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  RotateCw,
  Check,
  X,
  ShieldAlert,
  Cpu,
  Server,
  Laptop,
  Eye,
  Mic,
  FileText,
  Mail,
  Sparkles,
  BookOpen,
} from 'lucide-react';

interface SceneProps {
  visualCue: number;
  isPlaying: boolean;
}

/* -------------------------------------------------------------------------- */
/* SCENE 07: NEXT-TOKEN PROBABILITIES & SELF-SUPERVISED PRE-TRAINING          */
/* -------------------------------------------------------------------------- */
export const NextTokenPretrainingScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [selectedCandidate, setSelectedCandidate] = useState<'Paris' | 'the' | 'a'>('Paris');

  const candidates = [
    { token: 'Paris', pct: 71, color: '#EC4899' },
    { token: 'the', pct: 6, color: '#38BDF8' },
    { token: 'a', pct: 4, color: '#818CF8' },
    { token: 'home...', pct: 1, color: '#64748B' },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="ntp-probs"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
          >
            <div className="md:col-span-5 bg-slate-900/90 border border-slate-700 rounded-2xl p-5 space-y-3">
              <div className="text-xs font-mono text-pink-300">ONE TOKEN AT A TIME</div>
              <div className="text-base font-medium text-white leading-relaxed">
                The capital of France is{' '}
                <span className="px-2.5 py-0.5 rounded-lg bg-pink-500/25 border border-pink-400 font-mono text-pink-200 font-bold">
                  {selectedCandidate}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                An LLM does not recall a pre-written 200-word essay. At every step it ranks every
                token in its vocabulary.
              </p>
            </div>

            <div className="md:col-span-7 bg-slate-900/90 border border-slate-700 rounded-2xl p-5 space-y-3">
              <div className="text-xs font-mono text-slate-400">
                PROBABILITY FOR NEXT TOKEN (CLICK TO SAMPLE)
              </div>
              <div className="space-y-2.5">
                {candidates.map((c, idx) => (
                  <button
                    key={c.token}
                    onClick={() => {
                      if (c.token === 'Paris' || c.token === 'the' || c.token === 'a') {
                        setSelectedCandidate(c.token);
                      }
                    }}
                    className="w-full text-left space-y-1 cursor-pointer group"
                  >
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-white font-semibold group-hover:text-pink-300">
                        {c.token}
                      </span>
                      <span className="text-slate-300 tabular-nums">
                        {c.pct === 1 ? '<1%' : `${c.pct}%`}
                      </span>
                    </div>
                    <div className="h-3.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(4, c.pct)}%` }}
                        transition={{ duration: 0.6, delay: idx * 0.12 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: c.color }}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="ntp-gen-loop"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="text-center text-xs font-mono text-pink-300">
              5-STEP NEXT TOKEN GENERATION LOOP
            </div>
            <div className="grid grid-cols-5 gap-2.5">
              {[
                { n: 1, label: 'Read previous tokens', bg: 'bg-sky-500' },
                { n: 2, label: 'Calculate probabilities', bg: 'bg-violet-500' },
                { n: 3, label: 'Select one token', bg: 'bg-amber-500' },
                { n: 4, label: 'Add to sequence', bg: 'bg-emerald-500' },
                { n: 5, label: 'Repeat loop', bg: 'bg-cyan-500' },
              ].map((st, idx) => (
                <motion.div
                  key={st.n}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.14 }}
                  className="bg-slate-900/90 border border-slate-700 rounded-2xl p-3.5 flex flex-col items-center text-center gap-2.5"
                >
                  <div
                    className={`w-8 h-8 rounded-full ${st.bg} text-slate-950 font-mono text-sm font-bold flex items-center justify-center`}
                  >
                    {st.n}
                  </div>
                  <div className="text-xs font-medium text-slate-100 leading-snug">{st.label}</div>
                </motion.div>
              ))}
            </div>
            <div className="bg-slate-900/90 border border-pink-500/40 rounded-xl p-3.5 text-center text-sm text-white flex items-center justify-center gap-2">
              <RotateCw className="w-4 h-4 text-pink-400" />
              <span>
                Language generation is <span className="text-pink-300 font-semibold">probabilistic prediction</span> — not deterministic recall.
              </span>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="ntp-pretrain-loop"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-pink-300">SELF-SUPERVISED PRE-TRAINING (ONE-TIME PHASE)</span>
              <span className="text-emerald-300">No human labels needed</span>
            </div>

            <div className="grid grid-cols-5 gap-2.5">
              {[
                { n: 1, label: 'Read text', bg: 'bg-sky-500' },
                { n: 2, label: 'Predict next token', bg: 'bg-violet-500' },
                { n: 3, label: 'Compare real token', bg: 'bg-amber-500' },
                { n: 4, label: 'Measure error', bg: 'bg-emerald-500' },
                { n: 5, label: 'Adjust weights', bg: 'bg-pink-500' },
              ].map((st, idx) => (
                <motion.div
                  key={st.n}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.14 }}
                  className="bg-slate-900/90 border border-slate-700 rounded-2xl p-3.5 flex flex-col items-center text-center gap-2"
                >
                  <div
                    className={`w-8 h-8 rounded-full ${st.bg} text-slate-950 font-mono text-sm font-bold flex items-center justify-center`}
                  >
                    {st.n}
                  </div>
                  <div className="text-xs font-medium text-slate-100 leading-snug">{st.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-4 text-xs sm:text-sm text-slate-200 text-center">
              Like a child hearing language naturally: the{' '}
              <span className="text-emerald-300 font-semibold">correct next token is already inside the text</span>!
            </div>
          </motion.div>
        )}

        {visualCue === 3 && (
          <motion.div
            key="ntp-emergent"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="text-center text-xs font-mono text-pink-300">
              ONE SIMPLE TASK AT MASSIVE SCALE TEACHES THE BASE MODEL
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                {
                  title: 'Grammar',
                  desc: 'What sentence structure makes sense',
                  border: 'border-sky-500/40',
                },
                {
                  title: 'Facts',
                  desc: 'Paris is the capital of France',
                  border: 'border-emerald-500/40',
                },
                {
                  title: 'Style',
                  desc: 'Formal, casual, poetic, technical',
                  border: 'border-violet-500/40',
                },
                {
                  title: 'Reasoning Patterns',
                  desc: 'How ideas logically connect',
                  border: 'border-amber-500/40',
                },
              ].map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.14 }}
                  className={`bg-slate-900/90 border ${card.border} rounded-2xl p-4 space-y-1`}
                >
                  <div className="text-sm font-bold text-white">{card.title}</div>
                  <div className="text-xs text-slate-300">{card.desc}</div>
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
/* SCENE 08: FINE-TUNING: INSTRUCTION TUNING & RLHF                           */
/* -------------------------------------------------------------------------- */
export const FineTuningRlhfScene: React.FC<SceneProps> = ({ visualCue }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="ft-intro"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-5 space-y-2">
                <div className="text-xs font-mono text-slate-400">PRE-TRAINING</div>
                <div className="text-lg font-bold text-white">Teaches Language</div>
                <p className="text-xs sm:text-sm text-slate-300">
                  Base model knows grammar, facts &amp; patterns — it just completes text.
                </p>
              </div>
              <div className="bg-emerald-950/35 border-2 border-emerald-400/60 rounded-2xl p-5 space-y-2">
                <div className="text-xs font-mono text-emerald-300">FINE-TUNING</div>
                <div className="text-lg font-bold text-white">Teaches Useful Behaviour</div>
                <ul className="text-xs sm:text-sm text-slate-100 space-y-1">
                  <li>• Follow instructions</li>
                  <li>• Answer clearly</li>
                  <li>• Be helpful &amp; safe</li>
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="ft-inst"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="text-xs font-mono text-emerald-300 text-center">
              STEP 1: INSTRUCTION TUNING (INSTRUCTION → GOOD ANSWER EXAMPLES)
            </div>
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 text-center w-full md:w-44">
                <div className="text-sm font-bold text-white">Base Model</div>
                <div className="text-xs text-slate-400 mt-1">Already knows language</div>
              </div>

              <ArrowRight className="w-5 h-5 text-emerald-400 rotate-90 md:rotate-0 shrink-0" />

              <div className="flex-1 border border-dashed border-emerald-500/50 rounded-2xl p-3 space-y-2 bg-slate-950/60 w-full">
                {[
                  { i: 'Summarise this', a: 'Short summary' },
                  { i: 'Translate this', a: 'Accurate translation' },
                  { i: 'Explain this', a: 'Simple explanation' },
                ].map((pair, idx) => (
                  <motion.div
                    key={pair.i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.16 }}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs flex justify-between items-center gap-2"
                  >
                    <span className="font-mono text-sky-300">{pair.i}</span>
                    <span className="text-emerald-300 font-semibold">{pair.a}</span>
                  </motion.div>
                ))}
              </div>

              <ArrowRight className="w-5 h-5 text-emerald-400 rotate-90 md:rotate-0 shrink-0" />

              <div className="bg-emerald-950/40 border border-emerald-400 rounded-2xl p-4 text-center w-full md:w-44">
                <div className="text-sm font-bold text-emerald-200">Fine-Tuned Model</div>
                <div className="text-xs text-emerald-300 mt-1">Responds helpfully</div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="ft-rlhf"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="text-center text-xs font-mono text-emerald-300">
              STEP 2: RLHF — REINFORCEMENT LEARNING FROM HUMAN FEEDBACK
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { n: 1, text: 'Model generates multiple options', color: 'bg-sky-500' },
                { n: 2, text: 'Human evaluates responses', color: 'bg-violet-500' },
                { n: 3, text: 'AI learns preferred patterns', color: 'bg-amber-500' },
                { n: 4, text: 'Outputs align with humans', color: 'bg-emerald-500' },
              ].map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.14 }}
                  className="bg-slate-900/90 border border-slate-700 rounded-2xl p-3.5 text-center space-y-2"
                >
                  <div
                    className={`w-7 h-7 mx-auto rounded-full ${step.color} text-slate-950 font-mono text-xs font-bold flex items-center justify-center`}
                  >
                    {step.n}
                  </div>
                  <div className="text-xs text-slate-100 leading-snug">{step.text}</div>
                </motion.div>
              ))}
            </div>

            <div className="bg-slate-900/90 border border-emerald-500/40 rounded-xl p-3.5 text-center text-xs sm:text-sm text-slate-200">
              Instruction tuning teaches <span className="text-white font-semibold">how to answer</span>.
              RLHF teaches <span className="text-emerald-300 font-semibold">which answers people prefer</span> (safer, politer, less harmful).
            </div>
          </motion.div>
        )}

        {visualCue === 3 && (
          <motion.div
            key="ft-human-parallel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="bg-slate-900/90 border border-sky-500/40 rounded-2xl p-4 space-y-3">
              <div className="text-xs font-mono font-bold text-sky-300 text-center">
                HUMAN LEARNING
              </div>
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
                <div className="text-sky-200 font-semibold">1. Years of listening</div>
                <div className="text-slate-300">Learns spoken patterns → &ldquo;I like books.&rdquo;</div>
              </div>
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
                <div className="text-emerald-200 font-semibold">2. Teacher’s examples &amp; feedback</div>
                <div className="text-slate-300">Can write clearly &amp; politely</div>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-emerald-500/40 rounded-2xl p-4 space-y-3">
              <div className="text-xs font-mono font-bold text-emerald-300 text-center">
                MACHINE LEARNING
              </div>
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
                <div className="text-sky-200 font-semibold">1. Massive text pre-training</div>
                <div className="text-slate-300">Continues language → &ldquo;Once upon a time...&rdquo;</div>
              </div>
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
                <div className="text-emerald-200 font-semibold">2. Instruction-answer fine-tuning</div>
                <div className="text-slate-300">&ldquo;Explain photosynthesis.&rdquo; → Clear answer</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 09: OVERFITTING, GENERATIVE AI & CLASSIFICATION                      */
/* -------------------------------------------------------------------------- */
export const OverfittingGenerativeScene: React.FC<SceneProps> = ({ visualCue }) => {
  const [dataLevel, setDataLevel] = useState<'little' | 'enough'>('little');
  const [emailKind, setEmailKind] = useState<'spam' | 'ham'>('spam');

  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="ovf-bookshelf"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-mono text-rose-300">
                WHY BIGGER MODELS NEED MORE DATA (OVERFITTING)
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setDataLevel('little')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    dataLevel === 'little'
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  Little Data
                </button>
                <button
                  onClick={() => setDataLevel('enough')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    dataLevel === 'enough'
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  Enough Data
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={`rounded-2xl p-5 border space-y-3 transition-opacity ${
                  dataLevel === 'little'
                    ? 'bg-rose-950/30 border-rose-400'
                    : 'bg-slate-900/50 border-slate-800 opacity-65'
                }`}
              >
                <div className="text-sm font-bold text-white">Big Model + Little Data</div>
                <div className="grid grid-cols-6 gap-1.5 bg-amber-950/40 border border-amber-800/60 p-3 rounded-xl h-20 items-end">
                  <div className="h-12 bg-sky-500 rounded-sm" />
                  <div className="h-10 bg-rose-500 rounded-sm" />
                </div>
                <div className="text-xs text-rose-200 font-medium">
                  Memorises few examples (Overfitting) · Poor on new inputs!
                </div>
              </div>

              <div
                className={`rounded-2xl p-5 border space-y-3 transition-opacity ${
                  dataLevel === 'enough'
                    ? 'bg-emerald-950/30 border-emerald-400'
                    : 'bg-slate-900/50 border-slate-800 opacity-65'
                }`}
              >
                <div className="text-sm font-bold text-white">Big Model + Enough Data</div>
                <div className="grid grid-cols-12 gap-1 bg-amber-950/40 border border-amber-800/60 p-3 rounded-xl h-20 items-end">
                  {[12, 14, 11, 13, 14, 10, 13, 14, 12, 11, 14, 13].map((h, i) => (
                    <div
                      key={i}
                      className="rounded-sm"
                      style={{
                        height: `${h * 4}px`,
                        backgroundColor: i % 3 === 0 ? '#38BDF8' : i % 3 === 1 ? '#34D399' : '#FBBF24',
                      }}
                    />
                  ))}
                </div>
                <div className="text-xs text-emerald-200 font-medium">
                  Fills model capacity · Learns patterns &amp; generalises well!
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="gen-endless"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-4 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
              <span className="font-mono text-amber-300 font-bold">26 Letters</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
              <span className="text-slate-200">Arranged in different orders</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
              <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" /> Endless Stories, Textbooks &amp; Code
              </span>
            </div>

            <div className="bg-slate-900/90 border border-rose-500/40 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-4 bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-center space-y-2">
                <div className="text-xs font-mono text-sky-300 font-bold">~50,000 TOKENS</div>
                <div className="flex flex-wrap justify-center gap-1.5 font-mono text-[11px] text-slate-200">
                  {['the', 'cat', 'learn', 'code', 'ing'].map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-slate-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-3 text-center space-y-1">
                <div className="text-[11px] font-mono text-slate-400">One token at a time</div>
                <div className="text-xs font-mono text-rose-300">→ next → next →</div>
              </div>

              <div className="md:col-span-5 space-y-2 text-xs">
                {[
                  { label: 'Answer', ex: '"Because..."', c: 'text-emerald-300' },
                  { label: 'Summary', ex: '"In short..."', c: 'text-violet-300' },
                  { label: 'Translation', ex: '"Buenos días"', c: 'text-amber-300' },
                  { label: 'Code', ex: "print('Hi')", c: 'text-sky-300' },
                ].map((out) => (
                  <div
                    key={out.label}
                    className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 flex justify-between"
                  >
                    <span className={`font-semibold ${out.c}`}>{out.label}</span>
                    <span className="font-mono text-slate-300">{out.ex}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="gen-classifier"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-mono text-rose-300">
                CONSTRAINING COMPLETION: EMAIL CLASSIFIER
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setEmailKind('spam')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    emailKind === 'spam'
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  Promo Email
                </button>
                <button
                  onClick={() => setEmailKind('ham')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    emailKind === 'ham'
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  Team Update
                </button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 w-full md:w-52 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
                  <Mail className="w-4 h-4" /> Input Email
                </div>
                <div className="text-xs text-slate-200">
                  {emailKind === 'spam'
                    ? '"Claim your FREE prize now!!"'
                    : '"Meeting moved to 3 PM today."'}
                </div>
              </div>

              <ArrowRight className="w-5 h-5 text-slate-400 rotate-90 md:rotate-0 shrink-0" />

              <div className="bg-slate-900 border border-sky-500/40 rounded-2xl p-4 flex-1 text-center space-y-1">
                <div className="text-[11px] font-mono text-sky-300">CONSTRAINED PROMPT</div>
                <div className="text-xs sm:text-sm text-white">
                  &ldquo;You are an email classifier. Answer only:{' '}
                  <span className="font-mono font-bold">SPAM</span> or{' '}
                  <span className="font-mono font-bold">NOT SPAM</span>.&rdquo;
                </div>
              </div>

              <ArrowRight className="w-5 h-5 text-slate-400 rotate-90 md:rotate-0 shrink-0" />

              <motion.div
                key={emailKind}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`rounded-2xl px-5 py-4 border-2 font-mono text-base font-bold text-center w-full md:w-40 ${
                  emailKind === 'spam'
                    ? 'bg-rose-950/50 border-rose-400 text-rose-300'
                    : 'bg-emerald-950/50 border-emerald-400 text-emerald-300'
                }`}
              >
                {emailKind === 'spam' ? 'SPAM' : 'NOT SPAM'}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 10: FOUNDATION MODELS, LMMs, TRAINING VS INFERENCE & HARDWARE        */
/* -------------------------------------------------------------------------- */
export const FoundationHardwareScene: React.FC<SceneProps> = ({ visualCue }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="fnd-hub"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-5 bg-amber-950/35 border border-amber-400/60 rounded-2xl p-5 text-center space-y-3">
                <Sparkles className="w-7 h-7 text-amber-300 mx-auto" />
                <div className="text-base font-bold text-white">FOUNDATION MODEL</div>
                <div className="text-xs text-slate-300">
                  Trained on huge text, images, code &amp; more. Adapted via:
                </div>
                <div className="flex justify-center gap-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-sky-300">
                    Prompting
                  </span>
                  <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-emerald-300">
                    Fine-tuning
                  </span>
                </div>
              </div>

              <div className="md:col-span-7 grid grid-cols-2 gap-2.5 text-xs">
                {[
                  'Answering Questions',
                  'Summarizing Docs',
                  'Translating Languages',
                  'Writing Code',
                  'Generating Images',
                  'Data & Insights',
                ].map((task, idx) => (
                  <motion.div
                    key={task}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 font-medium"
                  >
                    {task}
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="text-center text-xs sm:text-sm font-medium text-amber-200">
              Every LLM is a foundation model, but not every foundation model is an LLM.
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="fnd-llm-lmm"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-5 space-y-4 text-center">
                <div className="text-lg font-bold text-white">LLM</div>
                <div className="text-xs text-sky-300 font-mono">Large Language Model (Text only)</div>
                <div className="flex items-center justify-center gap-3 text-xs font-mono py-2">
                  <div className="p-2.5 rounded-xl bg-slate-800 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-sky-300" /> Text
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                  <div className="p-2.5 rounded-xl bg-sky-950 border border-sky-500/50">Model</div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                  <div className="p-2.5 rounded-xl bg-slate-800">Text out</div>
                </div>
              </div>

              <div className="bg-slate-900/90 border-2 border-amber-400/60 rounded-2xl p-5 space-y-4 text-center">
                <div className="text-lg font-bold text-amber-200">LMM</div>
                <div className="text-xs text-emerald-300 font-mono">
                  Large Multimodal Model (More senses!)
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono py-2">
                  <span className="p-2 rounded-lg bg-slate-800 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-sky-300" /> Text
                  </span>
                  <span className="p-2 rounded-lg bg-slate-800 flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-emerald-300" /> Image
                  </span>
                  <span className="p-2 rounded-lg bg-slate-800 flex items-center gap-1">
                    <Mic className="w-3.5 h-3.5 text-amber-300" /> Audio
                  </span>
                  <ArrowRight className="w-4 h-4 text-amber-300" />
                  <span className="p-2 rounded-lg bg-amber-950 border border-amber-400 text-amber-200">
                    Answer
                  </span>
                </div>
              </div>
            </div>
            <div className="text-center text-xs sm:text-sm text-slate-300">
              An LMM is like an LLM equipped with more senses.
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="fnd-train-inf"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-900/90 border border-sky-500/40 rounded-2xl p-5 space-y-3">
                <div className="text-base font-bold text-white">Training = Learning</div>
                <p className="text-xs text-slate-300">
                  Reads massive text data and <span className="text-sky-300 font-semibold">changes its parameters</span>.
                </p>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs flex items-center justify-between">
                  <span>Huge Data</span>
                  <ArrowRight className="w-4 h-4 text-sky-400" />
                  <span className="text-sky-300">Weights Update</span>
                </div>
              </div>

              <div className="bg-slate-900/90 border border-emerald-500/50 rounded-2xl p-5 space-y-3">
                <div className="text-base font-bold text-white">Inference = Using</div>
                <p className="text-xs text-slate-300">
                  Parameters are <span className="text-emerald-300 font-semibold">frozen</span>; model predicts the next token.
                </p>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs flex items-center justify-between">
                  <span>Prompt</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-300">Frozen Weights → Token</span>
                </div>
              </div>
            </div>
            <div className="text-center text-xs sm:text-sm font-semibold text-amber-200">
              Training happens once. Inference happens every time you chat.
            </div>
          </motion.div>
        )}

        {visualCue === 3 && (
          <motion.div
            key="fnd-hardware"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="bg-slate-900/90 border border-amber-500/40 rounded-2xl p-5 space-y-2">
              <div className="text-xs font-mono text-amber-300">WHY HARDWARE MATTERS</div>
              <div className="text-sm sm:text-base font-medium text-white">
                The whole model must sit in fast memory: a <span className="font-mono text-amber-300 font-bold">70B parameter model</span> needs around{' '}
                <span className="font-mono text-rose-300 font-bold">~140 GB</span> just to hold its weights!
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-4 flex items-center gap-4">
                <Laptop className="w-10 h-10 text-slate-400 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white">Laptop / Phone</div>
                  <div className="text-xs text-slate-400">Limited fast memory · Runs small models only</div>
                </div>
              </div>

              <div className="bg-amber-950/35 border border-amber-400/60 rounded-2xl p-4 flex items-center gap-4">
                <Server className="w-10 h-10 text-amber-300 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-amber-200">GPU Server Cluster</div>
                  <div className="text-xs text-slate-200">Huge high-bandwidth VRAM (~140+ GB) for frontier LLMs</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 11: END-TO-END PIPELINE & WHAT ARE YOU ACTUALLY TALKING TO?          */
/* -------------------------------------------------------------------------- */
export const EndToEndPipelineScene: React.FC<SceneProps> = ({ visualCue }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {(visualCue === 0 || visualCue === 1) && (
          <motion.div
            key={`e2e-pipe-${visualCue}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-indigo-300">THE WHOLE LOOP: YOUR TEXT IN → NEXT WORD OUT</span>
              {visualCue === 1 && (
                <span className="text-emerald-300 font-semibold">Append pick &amp; run again!</span>
              )}
            </div>

            <div className="grid grid-cols-5 gap-2">
              {[
                {
                  n: 1,
                  title: 'tokenise',
                  box: 'The capital of France is',
                  zone: 'tokens enter',
                  bg: 'bg-sky-500',
                  active: true,
                },
                {
                  n: 2,
                  title: 'embed',
                  box: '464·3139·286 ·4881·318',
                  zone: 'tokens enter',
                  bg: 'bg-violet-500',
                  active: true,
                },
                {
                  n: 3,
                  title: '+ position',
                  box: 'vectors + position',
                  zone: 'attention × N',
                  bg: 'bg-amber-500',
                  active: true,
                },
                {
                  n: 4,
                  title: 'refine',
                  box: 'contextual vectors',
                  zone: 'attention × N',
                  bg: 'bg-emerald-500',
                  active: true,
                },
                {
                  n: 5,
                  title: 'unembed → pick',
                  box: 'Paris 71% · the 6% · a 4%',
                  zone: 'a token out',
                  bg: 'bg-cyan-500',
                  active: visualCue === 1,
                },
              ].map((st, idx) => (
                <motion.div
                  key={st.n}
                  initial={{ opacity: 0.4, y: 8 }}
                  animate={{ opacity: st.active ? 1 : 0.35, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`rounded-2xl border p-3 flex flex-col justify-between gap-2 text-center ${
                    st.active
                      ? 'bg-slate-900/95 border-indigo-400/50'
                      : 'bg-slate-950/60 border-slate-800'
                  }`}
                >
                  <div
                    className={`w-7 h-7 mx-auto rounded-full ${st.bg} text-slate-950 font-mono text-xs font-bold flex items-center justify-center`}
                  >
                    {st.n}
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-2 font-mono text-[11px] text-slate-100 min-h-[48px] flex items-center justify-center leading-snug">
                    {st.box}
                  </div>
                  <div className="text-xs font-mono font-bold text-indigo-300">{st.title}</div>
                  <div className="text-[10px] font-mono text-emerald-300">{st.zone}</div>
                </motion.div>
              ))}
            </div>

            {visualCue === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-950/35 border border-emerald-400/50 rounded-xl p-3 text-center text-xs sm:text-sm font-mono text-emerald-200 flex items-center justify-center gap-2"
              >
                <RotateCw className="w-4 h-4" />
                <span>
                  Append &ldquo;Paris&rdquo; → &ldquo;The capital of France is Paris&rdquo; → Run Steps 1–5 again!
                </span>
              </motion.div>
            )}
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="e2e-identity"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="bg-slate-900/90 border border-indigo-500/40 rounded-2xl p-5 space-y-3 text-center">
              <div className="text-xs font-mono text-indigo-300">
                A HELPFUL VOICE, NOT A PERSISTENT SELF
              </div>
              <div className="text-base font-bold text-white">
                Each chat has no inner life — it predicts: &ldquo;What should a good assistant say here?&rdquo;
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs font-mono">
                <span className="px-3 py-1.5 rounded-lg bg-sky-600/30 border border-sky-400 text-sky-200">
                  instructions
                </span>
                <span className="text-slate-400">+</span>
                <span className="px-3 py-1.5 rounded-lg bg-violet-600/30 border border-violet-400 text-violet-200">
                  current conversation
                </span>
                <span className="text-slate-400">+</span>
                <span className="px-3 py-1.5 rounded-lg bg-emerald-600/30 border border-emerald-400 text-emerald-200">
                  frozen model parameters
                </span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-4 text-xs sm:text-sm text-slate-200 space-y-1">
              <div className="font-mono text-amber-300 text-xs">WHY IDENTITY CAN CONFUSE IT:</div>
              <p>
                Ask &ldquo;Who made you?&rdquo; without system instructions, and a model may guess{' '}
                <span className="text-white font-semibold">&ldquo;ChatGPT by OpenAI&rdquo;</span> purely
                from training frequency!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 12: HALLUCINATIONS, SWISS-CHEESE LIMITS & FINAL SUMMARY              */
/* -------------------------------------------------------------------------- */
export const RealitiesLimitsRecapScene: React.FC<SceneProps> = ({ visualCue }) => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center px-6 py-4">
      <AnimatePresence mode="wait">
        {visualCue === 0 && (
          <motion.div
            key="lim-hallucination"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="bg-rose-950/35 border border-rose-500/50 rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono text-rose-300">
                <ShieldAlert className="w-4 h-4" /> HALLUCINATION: CONFIDENT BUT WRONG
              </div>
              <div className="text-sm font-medium text-white">
                Question: <span className="text-rose-300">&ldquo;Who will win IPL 2027?&rdquo;</span>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-sm text-emerald-300 font-medium">
                Fabricated Answer: &ldquo;Mumbai Indians will defeat Chennai Super Kings by 6 wickets in the final.&rdquo;
              </div>
            </div>

            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
                <span className="font-bold text-emerald-300">Fix 1:</span> Teach it to say &ldquo;I don’t know&rdquo;
              </div>
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
                <span className="font-bold text-sky-300">Fix 2:</span> Give it Search / Documents / Code tools
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 1 && (
          <motion.div
            key="lim-memory-straw"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/90 border border-sky-500/40 rounded-2xl p-4 space-y-2">
                <div className="text-xs font-mono text-sky-300">RECOLLECTION VS WORKING MEMORY</div>
                <p className="text-xs text-slate-300">
                  Knowledge in weights = vague recollection. Text in context window = precise working memory.
                </p>
                <div className="bg-sky-950/40 border border-sky-400/50 rounded-xl p-2.5 text-xs font-semibold text-white">
                  Don’t ask it to remember a chapter. Paste the chapter.
                </div>
              </div>

              <div className="bg-slate-900/90 border border-rose-500/40 rounded-2xl p-4 space-y-2">
                <div className="text-xs font-mono text-rose-300">TOKENS ≠ LETTERS + FIXED STEPS</div>
                <div className="text-sm font-bold text-rose-200">
                  How many &ldquo;r&rdquo;s are in &ldquo;strawberry&rdquo;?
                </div>
                <div className="flex gap-1.5 font-mono text-xs pt-1">
                  <span className="px-2 py-1 rounded bg-slate-800 text-slate-200">straw</span>
                  <span className="px-2 py-1 rounded bg-slate-800 text-slate-200">berry</span>
                </div>
                <p className="text-xs text-slate-300">
                  Reads token chunks, not letters. Use multi-step reasoning or code tools for exact counts!
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {visualCue === 2 && (
          <motion.div
            key="lim-cheese"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="w-full max-w-3xl bg-slate-900/90 border border-amber-500/40 rounded-2xl p-5 space-y-3"
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-amber-300">SWISS-CHEESE INTELLIGENCE</span>
              <span className="text-slate-300">Useful, not blindly trustworthy</span>
            </div>

            <svg viewBox="0 0 600 200" className="w-full h-auto">
              {/* Left statement */}
              <text x="20" y="92" fill="#F8FAFC" fontSize="14" fontWeight="bold">
                Powerful overall,
              </text>
              <text x="20" y="112" fill="#FBBF24" fontSize="14" fontWeight="bold">
                with random holes
              </text>

              {/* Cheese Wedge */}
              <path
                d="M 225 48 C 225 32 375 24 395 45 L 408 152 C 408 170 235 176 225 152 Z"
                fill="#F59E0B"
                stroke="#FBBF24"
                strokeWidth="3"
              />
              {/* Holes */}
              <circle cx="275" cy="70" r="14" fill="#0F172A" stroke="#D97706" strokeWidth="2" />
              <circle cx="350" cy="82" r="18" fill="#0F172A" stroke="#D97706" strokeWidth="2" />
              <circle cx="295" cy="122" r="12" fill="#0F172A" stroke="#D97706" strokeWidth="2" />
              <circle cx="355" cy="138" r="15" fill="#0F172A" stroke="#D97706" strokeWidth="2" />

              {/* Labels + Pointer lines */}
              <line x1="205" y1="54" x2="262" y2="66" stroke="#38BDF8" strokeWidth="2" />
              <text x="150" y="54" fill="#38BDF8" fontSize="12" fontFamily="monospace" fontWeight="bold">
                Math Slip
              </text>

              <line x1="445" y1="62" x2="368" y2="78" stroke="#FB7185" strokeWidth="2" />
              <text x="452" y="66" fill="#FB7185" fontSize="12" fontFamily="monospace" fontWeight="bold">
                Fake Fact
              </text>

              <line x1="190" y1="145" x2="283" y2="124" stroke="#A78BFA" strokeWidth="2" />
              <text x="95" y="150" fill="#A78BFA" fontSize="12" fontFamily="monospace" fontWeight="bold">
                Bad Counting
              </text>

              <line x1="445" y1="154" x2="370" y2="140" stroke="#F43F5E" strokeWidth="2" />
              <text x="452" y="158" fill="#F43F5E" fontSize="12" fontFamily="monospace" fontWeight="bold">
                Overconfident
              </text>
            </svg>
          </motion.div>
        )}

        {visualCue === 3 && (
          <motion.div
            key="lim-is-isnot"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-3xl space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-emerald-950/35 border border-emerald-500/50 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-300">
                  <Check className="w-4 h-4" /> AN LLM IS
                </div>
                <ul className="text-xs sm:text-sm text-slate-100 space-y-1.5">
                  <li>• Next-token predictor in learned weights</li>
                  <li>• Strong within its training text</li>
                  <li>• One general model steered with words</li>
                </ul>
              </div>

              <div className="bg-rose-950/30 border border-rose-500/45 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-300">
                  <X className="w-4 h-4" /> AN LLM IS NOT
                </div>
                <ul className="text-xs sm:text-sm text-slate-200 space-y-1.5">
                  <li>• A live always-current database</li>
                  <li>• A calculator checking its own work</li>
                  <li>• Able to access private data without tools</li>
                </ul>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-sky-500/40 rounded-xl p-3.5 text-center text-xs sm:text-sm text-white flex items-center justify-center gap-2">
              <Cpu className="w-4 h-4 text-sky-400 shrink-0" />
              <span>
                Need current or exact results? Verify it or give the model a tool. Thanks for watching!
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
