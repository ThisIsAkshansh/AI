export type SceneVisualType =
  | 'what-is-llm'
  | 'tokens-vocab'
  | 'embeddings-sizes'
  | 'bottleneck-attention'
  | 'modeling-styles'
  | 'transformer-stack'
  | 'next-token-pretraining'
  | 'fine-tuning-rlhf'
  | 'overfitting-generative'
  | 'foundation-hardware'
  | 'end-to-end-pipeline'
  | 'realities-limits-recap';

export interface LectureBeat {
  id: string;
  sceneId: SceneVisualType;
  visualCue: number; // 0..3 sub-animation stage inside the scene
  estimatedDurationSec: number;
  caption: string;
  voiceText: string;
  speechScript: string; // Devanagari Hindi + Latin English terms for authentic Indian neural pronunciation
  voiceStyle: string;
  keyFormulaOrTerm?: string;
}

export interface LectureScene {
  id: SceneVisualType;
  chapterNumber: string;
  paperLabel: string;
  title: string;
  hinglishSubtitle: string;
  year: string;
  pdfPages: string;
  accentColor: string;
  keyTakeaway: string;
  beats: LectureBeat[];
}

export interface VoiceOption {
  id: 'ananya' | 'neerja' | 'madhur';
  label: string;
  persona: string;
  geminiVoice: 'Kore' | 'Zephyr' | 'Charon';
}

export const VOICE_OPTIONS: VoiceOption[] = [
  {
    id: 'ananya',
    label: 'Ananya · Soft Hinglish (Female)',
    persona: 'Warm, soft-spoken young Indian woman speaking natural Hinglish',
    geminiVoice: 'Kore',
  },
  {
    id: 'neerja',
    label: 'Neerja · Expressive Indian (Female)',
    persona: 'Expressive young Indian female lecturer, clear English-dominant Hinglish',
    geminiVoice: 'Zephyr',
  },
  {
    id: 'madhur',
    label: 'Madhur · Steady Hinglish (Male)',
    persona: 'Calm, articulate Indian tech educator',
    geminiVoice: 'Charon',
  },
];

const BASE_STYLE =
  'Warm, soft-spoken, articulate young Indian woman professor teaching in natural Hinglish with steady pace and gentle expressive modulation.';

export const LECTURE_SCENES: LectureScene[] = [
  {
    id: 'what-is-llm',
    chapterNumber: '01',
    paperLabel: 'Foundations & Scale',
    title: 'What Is Intelligence & Inside "Large Language Model"?',
    hinglishSubtitle: 'Unstructured data se actionable knowledge aur "Large" ka asli matlab.',
    year: 'Recap',
    pdfPages: 'Pages 1–16',
    accentColor: '#38BDF8',
    keyTakeaway:
      'An LLM is a massive Transformer trained on one core task: predict the next token.',
    beats: [
      {
        id: 'm01_b1',
        sceneId: 'what-is-llm',
        visualCue: 0,
        estimatedDurationSec: 19,
        keyFormulaOrTerm: 'Intelligence = Information → Knowledge',
        caption:
          'Namaste! Demis Hassabis kehte hain: intelligence unstructured info ko actionable knowledge mein badalti hai.',
        voiceText:
          'Namaste dosto! Aaj hum chalenge Inside the Modern LLM. Demis Hassabis kehte hain ki intelligence unstructured info ko useful knowledge mein badalti hai. Pehle machines fixed rules follow karti thin, par Machine Learning se ab woh faces, games aur bhasha samajhti hain.',
        speechScript:
          'नमस्ते दोस्तों! आज हम चलेंगे Inside the Modern LLM. Demis Hassabis कहते हैं कि intelligence unstructured info को useful knowledge में बदलती है। पहले machines fixed rules follow करती थीं, पर Machine Learning से अब वो faces, games और भाषा समझती हैं।',
        voiceStyle: `${BASE_STYLE} Warm storytelling opening.`,
      },
      {
        id: 'm01_b2',
        sceneId: 'what-is-llm',
        visualCue: 1,
        estimatedDurationSec: 20,
        keyFormulaOrTerm: 'Model (Patterns) + Language (Text Data)',
        caption:
          'Model patterns seekhta hai ("The sun rises in the ___ → east"), aur Language uska training data hai.',
        voiceText:
          '"Large Language Model" ke teen hisse hain. Pehla, Model: jo examples se pattern seekh kar predict kare, jaise "The sun rises in the ___" se "east". Doosra, Language: yeh books, websites, conversations, articles aur code se shabdon ka rishta seekhta hai.',
        speechScript:
          '"Large Language Model" के तीन हिस्से हैं। पहला, Model: जो examples से pattern सीख कर predict करे, जैसे "The sun rises in the" से "east". दूसरा, Language: यह books, websites, conversations, articles और code से शब्दों का रिश्ता सीखता है।',
        voiceStyle: `${BASE_STYLE} Clear foundational tone.`,
      },
      {
        id: 'm01_b3',
        sceneId: 'what-is-llm',
        visualCue: 2,
        estimatedDurationSec: 21,
        keyFormulaOrTerm: 'Large = Massive Text + Billions of Parameters',
        caption:
          'GPT-1 (117M) se GPT-2 (1.5B), GPT-3 (175B) aur Trillions tak: "Large" ek moving label hai.',
        voiceText:
          'Teesra hai Large: massive text aur billions of parameters, jo training mein adjust hote hain. Graph dekhiye: GPT 1 ke 117 million se GPT 2 mein 1.5 billion, GPT 3 mein 175 billion, aur aaj trillions tak! "Large" ek moving label hai.',
        speechScript:
          'तीसरा है Large: massive text और billions of parameters, जो training में adjust होते हैं। Graph देखिए: GPT 1 के 117 million से GPT 2 में 1.5 billion, GPT 3 में 175 billion, और आज trillions तक! "Large" एक moving label है।',
        voiceStyle: `${BASE_STYLE} Analytical emphasis on scaling milestones.`,
      },
      {
        id: 'm01_b4',
        sceneId: 'what-is-llm',
        visualCue: 3,
        estimatedDurationSec: 19,
        keyFormulaOrTerm: 'Core Task: Predict Next Token',
        caption:
          'Computers sirf numbers samajhte hain — toh AI bhasha kaise "sochta" aur next token predict karta hai?',
        voiceText:
          'LLM ek bada Transformer neural network hai jiska ek hi core kaam hai: agla token predict karna. Isi se translation, Q and A aur coding sab hota hai. Par computers toh sirf numbers samajhte hain, toh AI bhasha kaise padhta hai? Chaliye dekhte hain!',
        speechScript:
          'LLM एक बड़ा Transformer neural network है जिसका एक ही core काम है: अगला token predict करना। इसी से translation, Q and A और coding सब होता है। पर computers तो सिर्फ numbers समझते हैं, तो AI भाषा कैसे पढ़ता है? चलिए देखते हैं!',
        voiceStyle: `${BASE_STYLE} Thoughtful bridge into mechanism.`,
      },
    ],
  },
  {
    id: 'tokens-vocab',
    chapterNumber: '02',
    paperLabel: 'Text to Numbers',
    title: 'Tokens, Granularity Tradeoff & Vocabulary IDs',
    hinglishSubtitle: 'Letters bahut chhote, words bahut zyada — tokens beech ka sweet spot hain.',
    year: 'Step 01',
    pdfPages: 'Pages 17–24',
    accentColor: '#22D3EE',
    keyTakeaway:
      'Models split text into sub-word tokens and look up each token’s fixed integer ID in a vocabulary.',
    beats: [
      {
        id: 'm02_b1',
        sceneId: 'tokens-vocab',
        visualCue: 0,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'unbelievable → un | believe | able',
        caption:
          'Model poora sentence ek saath nahi padhta; woh use tokens mein todta hai — poora word ya word ka tukda.',
        voiceText:
          'Aapka sentence "I love pizza" model seedha nahi padhta. Woh pehle use chhote chunks mein todta hai jinhe tokens kehte hain. Kabhi token poora word hota hai, jaise "love", aur kabhi tukda, jaise "un", "believe", "able".',
        speechScript:
          'आपका sentence "I love pizza" model सीधा नहीं पढ़ता। वो पहले उसे छोटे chunks में तोड़ता है जिन्हें tokens कहते हैं। कभी token पूरा word होता है, जैसे "love", और कभी टुकड़ा, जैसे "un", "believe", "able".',
        voiceStyle: `${BASE_STYLE} Clear grounded explanation.`,
      },
      {
        id: 'm02_b2',
        sceneId: 'tokens-vocab',
        visualCue: 1,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Letters (Too Small) · Words (Too Many) · Tokens (Just Right)',
        caption:
          'Letters mein meaning kam hota hai, words ki dictionary gigantic hoti hai — tokens best middle ground hain.',
        voiceText:
          'Sirf letters lein toh koi meaning nahi bachta, aur har poora word store karein toh dictionary gigantic ho jaati hai. Tokens perfect middle ground hain: inmein meaning bhi rehta hai aur naye shabd bhi aasani se ban jaate hain!',
        speechScript:
          'सिर्फ letters लें तो कोई meaning नहीं बचता, और हर पूरा word store करें तो dictionary gigantic हो जाती है। Tokens perfect middle ground हैं: इनमें meaning भी रहता है और नए शब्द भी आसानी से बन जाते हैं!',
        voiceStyle: `${BASE_STYLE} Analytical comparison tone.`,
      },
      {
        id: 'm02_b3',
        sceneId: 'tokens-vocab',
        visualCue: 2,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'cat → #4921 · pizza → #18374 · ing → #287',
        caption:
          'Model ki fixed Vocabulary hoti hai: har token ka ek ID number hota hai, jaise cat = #4921.',
        voiceText:
          'Model ki ek fixed token list hoti hai jise Vocabulary kehte hain, aur har token ko ek ID milta hai. Model "cat" nahi dekhta; woh padhta hai token number 4921, aur har word ko aise hi fixed number se pehchanta hai!',
        speechScript:
          'Model की एक fixed token list होती है जिसे Vocabulary कहते हैं, और हर token को एक ID मिलता है। Model "cat" नहीं देखता; वो पढ़ता है token number 4921, और हर word को ऐसे ही fixed number से पहचानता है!',
        voiceStyle: `${BASE_STYLE} Crisp numeric pacing.`,
      },
    ],
  },
  {
    id: 'embeddings-sizes',
    chapterNumber: '03',
    paperLabel: 'Meaning Vectors',
    title: 'Embeddings, Semantic Map & Contextual Vectors',
    hinglishSubtitle: 'ID sirf label hai — meaning milti hai high-dimensional vectors aur context se.',
    year: 'Step 02',
    pdfPages: 'Pages 25–35',
    accentColor: '#A78BFA',
    keyTakeaway:
      'Static embeddings give a starting vector; context turns "bank" into river bank or money bank.',
    beats: [
      {
        id: 'm03_b1',
        sceneId: 'embeddings-sizes',
        visualCue: 0,
        estimatedDurationSec: 13,
        keyFormulaOrTerm: 'king → ID 7615 → [0.12, -0.83, 0.55, ...]',
        caption:
          'Token ID sirf ek roll number hai; us ID se model ek number list (Embedding Vector) lookup karta hai.',
        voiceText:
          'Token ID toh bas ek roll number hai! Is ID se model ek learned numbers ki list lookup karta hai. Isi vector ko Embedding kehte hain, jo har token ka starting mathematical meaning store karta hai.',
        speechScript:
          'Token ID तो बस एक roll number है! इस ID से model एक learned numbers की list lookup करता है। इसी vector को Embedding कहते हैं, जो हर token का starting mathematical meaning store करता है।',
        voiceStyle: `${BASE_STYLE} Smooth intuitive pacing.`,
      },
      {
        id: 'm03_b2',
        sceneId: 'embeddings-sizes',
        visualCue: 1,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'king − man + woman ≈ queen',
        caption:
          'Embeddings meaning ka map banati hain: distance similarity dikhata hai, aur direction rishte!',
        voiceText:
          'Training mein similar words map par paas aa jaate hain! Cat aur kitten paas, doctor aur hospital paas, par banana aur airplane door. Aur direction se rishte dikhte hain: king minus man plus woman barabar queen!',
        speechScript:
          'Training में similar words map पर पास आ जाते हैं! Cat और kitten पास, doctor और hospital पास, पर banana और airplane दूर। और direction से रिश्ते दिखते हैं: king minus man plus woman बराबर queen!',
        voiceStyle: `${BASE_STYLE} Energetic geometric intuition.`,
      },
      {
        id: 'm03_b3',
        sceneId: 'embeddings-sizes',
        visualCue: 2,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'River bank vs Money bank (3-Step Shift)',
        caption:
          'Static embedding har baar same vector deti hai; Contextual embedding aas-paas ke shabdon se matlab badalti hai.',
        voiceText:
          '"Bank" ka static vector har baar same hota hai. Par "river bank" aur "money in the bank" alag hain! Contextual embedding pehle same vector leta hai, aas-paas ke words padhta hai, aur sahi meaning update kar deta hai.',
        speechScript:
          '"Bank" का static vector हर बार same होता है। पर "river bank" और "money in the bank" अलग हैं! Contextual embedding पहले same vector लेता है, आस-पास के words पढ़ता है, और सही meaning update कर देता है।',
        voiceStyle: `${BASE_STYLE} Clear step-by-step clarity.`,
      },
      {
        id: 'm03_b4',
        sceneId: 'embeddings-sizes',
        visualCue: 3,
        estimatedDurationSec: 21,
        keyFormulaOrTerm: 'Vocab Size · Context Window · Embedding Length',
        caption:
          'Ek LLM ke 3 alag "Sizes": Vocabulary (32k–128k), Context Length (1k–1M+), Embedding Length (512–12,288).',
        voiceText:
          'Model ke teen alag sizes hote hain: Vocabulary size, 32k se Llama 3 mein 128k tokens tak; Context window, ek pass ki input plus output limit, 1k se 1 million plus tak; aur Embedding length, 512 se GPT 3 mein 12,288 tak!',
        speechScript:
          'Model के तीन अलग sizes होते हैं: Vocabulary size, 32 thousand से Llama 3 में 128 thousand tokens तक; Context window, एक pass की input plus output limit, 1 thousand से 1 million plus तक; और Embedding length, 512 से GPT 3 में 12,288 तक!',
        voiceStyle: `${BASE_STYLE} Analytical numeric delivery.`,
      },
    ],
  },
  {
    id: 'bottleneck-attention',
    chapterNumber: '04',
    paperLabel: 'Core Breakthrough',
    title: 'Long-Range Bottleneck & Self-Attention',
    hinglishSubtitle: 'Purane RNNs door ka clue bhool jaate the — Self-Attention sab shabdon ko ek saath dekhta hai.',
    year: 'Step 03',
    pdfPages: 'Pages 36–53',
    accentColor: '#F59E0B',
    keyTakeaway:
      'Self-Attention lets every word look directly at every other word at once and pull in what matters.',
    beats: [
      {
        id: 'm04_b1',
        sceneId: 'bottleneck-attention',
        visualCue: 0,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'Nearby Clue (sky) vs Far Clue (France → French)',
        caption:
          '"Clouds are in the ___" aasan hai, par "I grew up in France... speak fluent ___" mein clue bahut peeche hai.',
        voiceText:
          '"The clouds are in the ___" mein clue paas hai, toh "sky" turant aata hai. Par "I grew up in France, and after many years abroad, I still speak fluent ___" mein "France" bahut door hai, aur signal kamzor pad jaata hai!',
        speechScript:
          '"The clouds are in the" में clue पास है, तो "sky" तुरंत आता है। पर "I grew up in France, and after many years abroad, I still speak fluent..." में "France" बहुत दूर है, और signal कमज़ोर पड़ जाता है!',
        voiceStyle: `${BASE_STYLE} Storytelling contrast.`,
      },
      {
        id: 'm04_b2',
        sceneId: 'bottleneck-attention',
        visualCue: 1,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'RNN Memory Squeeze-Out Bottleneck',
        caption:
          'Purane RNNs ek-ek word padh kar ek chhote memory dabbe mein bhar rahe the — purane clues dab jaate the!',
        voiceText:
          'Purane RNN models left se right ek-ek word padhte the aur sab kuch ek chhoti si memory mein squeeze karte the. Blank tak aate-aate "France" dab kar gayab ho jaata! Model ko words pata the, par dhyaan kis par dein, yeh nahi.',
        speechScript:
          'पुराने RNN models left से right एक-एक word पढ़ते थे और सब कुछ एक छोटी सी memory में squeeze करते थे। Blank तक आते-आते "France" दब कर गायब हो जाता! Model को words पता थे, पर ध्यान किस पर दें, यह नहीं।',
        voiceStyle: `${BASE_STYLE} Clear bottleneck explanation.`,
      },
      {
        id: 'm04_b3',
        sceneId: 'bottleneck-attention',
        visualCue: 2,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: '"The animal didn\'t cross the street because it was too tired"',
        caption:
          'Self-Attention: "it" seedha "animal" par high relevance lock karta hai, bina beech ke words mein khoye!',
        voiceText:
          'Yahan aaya Self-Attention! Jaise "The animal didn\'t cross the street because it was too tired" mein hamara dimag "it" ko seedha "animal" se jodta hai, waise hi Attention har token ko sabhi tokens se ek saath jodne deta hai.',
        speechScript:
          'यहाँ आया Self-Attention! जैसे "The animal didn\'t cross the street because it was too tired" में हमारा दिमाग "it" को सीधा "animal" से जोड़ता है, वैसे ही Attention हर token को सभी tokens से एक साथ जोड़ने देता है।',
        voiceStyle: `${BASE_STYLE} Energetic breakthrough pacing.`,
      },
      {
        id: 'm04_b4',
        sceneId: 'bottleneck-attention',
        visualCue: 3,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'Without vs With Attention',
        caption:
          'With Attention: dynamic context, long-range dependencies, aur ChatGPT, Claude, Gemini ki neev.',
        voiceText:
          'Farq saaf hai: bina Attention ke lambe text mein meaning bigadta tha. With Attention, AI dynamic context samajhta hai, door ke clues jodta hai, aur reasoning wa translation master karta hai — yahi ChatGPT, Claude aur Gemini ki jaan hai.',
        speechScript:
          'फ़र्क साफ़ है: बिना Attention के लंबे text में meaning बिगड़ता था। With Attention, AI dynamic context समझता है, दूर के clues जोड़ता है, और reasoning व translation master करता है — यही ChatGPT, Claude और Gemini की जान है।',
        voiceStyle: `${BASE_STYLE} Confident wrap-up.`,
      },
    ],
  },
  {
    id: 'modeling-styles',
    chapterNumber: '05',
    paperLabel: 'Training Objectives',
    title: 'Auto-Regressive (GPT) vs Masked (BERT) Styles',
    hinglishSubtitle: 'Kaunsa text chhupaya jaata hai, wahi tay karta hai model likhega ya samjhega.',
    year: 'Step 04',
    pdfPages: 'Pages 54–60',
    accentColor: '#34D399',
    keyTakeaway:
      'Auto-regressive models write forward (GPT-style); Masked models fill blanks using both sides (BERT-style).',
    beats: [
      {
        id: 'm05_b1',
        sceneId: 'modeling-styles',
        visualCue: 0,
        estimatedDurationSec: 12,
        keyFormulaOrTerm: 'Training Task = "Predict the hidden text"',
        caption:
          'Har language model "predict the hidden text" seekhta hai — par blank kahan hai, yeh sab kuch badal deta hai!',
        voiceText:
          'Language models ko sikhane ka basic rule ek hi hai: chhupaya gaya text predict karo. Par aap sentence mein kahan blank chhodte hain, isse do bilkul alag tarah ke models bante hain!',
        speechScript:
          'Language models को सिखाने का basic rule एक ही है: छुपाया गया text predict करो। पर आप sentence में कहाँ blank छोड़ते हैं, इससे दो बिल्कुल अलग तरह के models बनते हैं!',
        voiceStyle: `${BASE_STYLE} Clean conceptual setup.`,
      },
      {
        id: 'm05_b2',
        sceneId: 'modeling-styles',
        visualCue: 1,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'Auto-Regressive (GPT) · Left Context → Next Token',
        caption:
          'GPT-style sirf pehle ke words dekh kar aage likhta hai — chatbots, stories aur code ke liye best!',
        voiceText:
          'Pehla hai Auto-regressive GPT-style: yeh sirf pichhle shabd dekh kar agla token aage likhta hai, jaise "I love pizza because it is tasty". Yeh chatbots, stories aur coding ke liye best hai!',
        speechScript:
          'पहला है Auto-regressive GPT-style: यह सिर्फ पिछले शब्द देख कर अगला token आगे लिखता है, जैसे "I love pizza because it is tasty". यह chatbots, stories और coding के लिए best है!',
        voiceStyle: `${BASE_STYLE} Upbeat instructional tone.`,
      },
      {
        id: 'm05_b3',
        sceneId: 'modeling-styles',
        visualCue: 2,
        estimatedDurationSec: 13,
        keyFormulaOrTerm: 'Masked (BERT) · Both Sides → [MASK]',
        caption:
          'BERT-style dono taraf dekh kar [MASK] bharta hai — search, classification aur sentiment ke liye best.',
        voiceText:
          'Doosra hai Masked BERT-style: yeh dono taraf ke context se beech ka MASK bharta hai, jaise "I love MASK because it is tasty". Yeh search, sentiment aur classification mein champion hai!',
        speechScript:
          'दूसरा है Masked BERT-style: यह दोनों तरफ़ के context से बीच का MASK भरता है, जैसे "I love MASK because it is tasty". यह search, sentiment और classification में champion है!',
        voiceStyle: `${BASE_STYLE} Balanced contrast wrap-up.`,
      },
    ],
  },
  {
    id: 'transformer-stack',
    chapterNumber: '06',
    paperLabel: 'Architecture',
    title: 'Transformers & Positional Encoding Stack',
    hinglishSubtitle: 'Parallel processing + order ka ehsaas + layered refinement = "pizza" prediction!',
    year: '2017–Now',
    pdfPages: 'Pages 61–78',
    accentColor: '#60A5FA',
    keyTakeaway:
      'Embeddings give meaning, positional encoding gives sequence, and stacked layers enrich meaning for prediction.',
    beats: [
      {
        id: 'm06_b1',
        sceneId: 'transformer-stack',
        visualCue: 0,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: '"Attention Is All You Need" — Vaswani et al., 2017',
        caption:
          '2017 ke Transformer paper ne slow word-by-word RNNs ko parallel processing se replace kar diya.',
        voiceText:
          '2017 ke paper "Attention Is All You Need" ne Transformer diya, jisne AI ko smartphones jaisi kranti di! Slow RNNs ke badle Transformers saare words ek saath parallel process karte hain aur billions parameters tak scale hote hain.',
        speechScript:
          '2017 के paper "Attention Is All You Need" ने Transformer दिया, जिसने AI को smartphones जैसी क्रांति दी! Slow RNNs के बदले Transformers सारे words एक साथ parallel process करते हैं और billions parameters तक scale होते हैं।',
        voiceStyle: `${BASE_STYLE} Energetic historical milestone.`,
      },
      {
        id: 'm06_b2',
        sceneId: 'transformer-stack',
        visualCue: 1,
        estimatedDurationSec: 17,
        keyFormulaOrTerm: 'Dog bites man ≠ Man bites dog',
        caption:
          'Parallel processing mein order nahi hota! Positional Encoding har token ko uski seat number deta hai.',
        voiceText:
          'Par saare words ek saath padhne par order kaise bachega? "Dog bites man" aur "Man bites dog" ke words same hain par matlab ulta! Isliye Positional Encoding jodi jaati hai: Embeddings meaning deti hain, Positional Encoding sequence.',
        speechScript:
          'पर सारे words एक साथ पढ़ने पर order कैसे बचेगा? "Dog bites man" और "Man bites dog" के words same हैं पर मतलब उल्टा! इसलिए Positional Encoding जोड़ी जाती है: Embeddings meaning देती हैं, Positional Encoding sequence.',
        voiceStyle: `${BASE_STYLE} Crisp memorable contrast.`,
      },
      {
        id: 'm06_b3',
        sceneId: 'transformer-stack',
        visualCue: 2,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'Tokens → Embeddings + Position → Layer 1 & Layer 2',
        caption:
          'Input "I" aur "love" upar chalte hain: Token Embeddings + Positional Encoding → Self-Attention + Feed-Forward layers.',
        voiceText:
          'Transformer ka flow dekhiye: neeche "I" aur "love" tokens mein Embeddings aur Positional Encoding judti hai. Phir woh Layer 1, Layer 2 aur kai stacked blocks se guzarte hain, jahan Self-Attention aur Feed-Forward networks mil kar kaam karte hain.',
        speechScript:
          'Transformer का flow देखिए: नीचे "I" और "love" tokens में Embeddings और Positional Encoding जुड़ती है। फिर वो Layer 1, Layer 2 और कई stacked blocks से गुज़रते हैं, जहाँ Self-Attention और Feed-Forward networks मिल कर काम करते हैं।',
        voiceStyle: `${BASE_STYLE} Step-by-step architecture walkthrough.`,
      },
      {
        id: 'm06_b4',
        sceneId: 'transformer-stack',
        visualCue: 3,
        estimatedDurationSec: 12,
        keyFormulaOrTerm: 'Richer Meaning Across Layers → "pizza"',
        caption:
          'Har layer ke saath meaning aur gehra hota jaata hai, aur top par Next Token Prediction "pizza" nikalta hai!',
        voiceText:
          'Har layer ke baad tokens ka meaning aur rich hota jaata hai. Aakhir mein top head un enriched vectors ko padh kar Next Token Prediction karta hai — aur "I love" ke baad output aata hai: "pizza"!',
        speechScript:
          'हर layer के बाद tokens का meaning और rich होता जाता है। आख़िर में top head उन enriched vectors को पढ़ कर Next Token Prediction करता है — और "I love" के बाद output आता है: "pizza"!',
        voiceStyle: `${BASE_STYLE} Satisfying synthesis tone.`,
      },
    ],
  },
  {
    id: 'next-token-pretraining',
    chapterNumber: '07',
    paperLabel: 'Generation & Training',
    title: 'Next-Token Probabilities & Self-Supervised Pre-Training',
    hinglishSubtitle: 'Essay yaad nahi rehta — har token probability se chuna jaata hai, bina human labels ke!',
    year: 'Stage 01',
    pdfPages: 'Pages 79–99',
    accentColor: '#EC4899',
    keyTakeaway:
      'Generation is probabilistic step-by-step sampling; Pre-training learns grammar, facts, style & reasoning from raw text.',
    beats: [
      {
        id: 'm07_b1',
        sceneId: 'next-token-pretraining',
        visualCue: 0,
        estimatedDurationSec: 18,
        keyFormulaOrTerm: 'The capital of France is ___ → Paris (71%), the (6%), a (4%)',
        caption:
          '200-word essay pehle se stored nahi hota! Model ek baar mein sirf ek token ki probability nikalta hai.',
        voiceText:
          'Kya ChatGPT ko 200-word essay pehle se yaad tha? Nahi! Woh ek baar mein ek hi token predict karta hai. Jaise "The capital of France is ___" par Paris ko 71%, "the" ko 6%, aur "a" ko 4% probability milti hai.',
        speechScript:
          'क्या ChatGPT को 200-word essay पहले से याद था? नहीं! वो एक बार में एक ही token predict करता है। जैसे "The capital of France is" पर Paris को 71%, "the" को 6%, और "a" को 4% probability मिलती है।',
        voiceStyle: `${BASE_STYLE} Engaging probability breakdown.`,
      },
      {
        id: 'm07_b2',
        sceneId: 'next-token-pretraining',
        visualCue: 1,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Read → Probabilities → Select 1 → Append → Repeat',
        caption:
          '5-Step Generation Loop: language generation deterministic recall nahi, probabilistic prediction hai.',
        voiceText:
          'Yeh 5-step loop dekhiye: pichhle tokens padho, probabilities nikalo, ek token chuno, sequence mein jodo, aur repeat! Yani language generation rata-rataya recall nahi, balki probabilistic prediction hai.',
        speechScript:
          'यह 5-step loop देखिए: पिछले tokens पढ़ो, probabilities निकालो, एक token चुनो, sequence में जोड़ो, और repeat! यानी language generation रटा-रटाया recall नहीं, बल्कि probabilistic prediction है।',
        voiceStyle: `${BASE_STYLE} Crisp cadence.`,
      },
      {
        id: 'm07_b3',
        sceneId: 'next-token-pretraining',
        visualCue: 2,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Self-Supervised Loop: No Human Labels Needed',
        caption:
          'Bacche ki tarah sun kar seekhna: Pre-training mein real text mein hi answer chhupa hota hai!',
        voiceText:
          'Yeh probabilities aati hain Pre-training se! Jaise baccha bina rules ke sun kar seekhta hai, model massive text padh kar agla token guess karta hai, real token se error naap kar weights adjust karta hai — bina kisi human label ke!',
        speechScript:
          'यह probabilities आती हैं Pre-training से! जैसे बच्चा बिना rules के सुन कर सीखता है, model massive text पढ़ कर अगला token guess करता है, real token से error नाप कर weights adjust करता है — बिना किसी human label के!',
        voiceStyle: `${BASE_STYLE} Warm analogy plus training loop.`,
      },
      {
        id: 'm07_b4',
        sceneId: 'next-token-pretraining',
        visualCue: 3,
        estimatedDurationSec: 13,
        keyFormulaOrTerm: 'Grammar + Facts + Style + Reasoning Patterns',
        caption:
          'Is ek simple task ko massive scale par dohrane se base model grammar, facts, style aur reasoning seekh jaata hai.',
        voiceText:
          'Is ek simple task ko massive scale par karne se model khud chaar cheezein seekh jaata hai: Grammar, duniya ke Facts, likhne ka Style, aur Reasoning patterns. Isse banta hai hamara Base Model!',
        speechScript:
          'इस एक simple task को massive scale पर करने से model खुद चार चीज़ें सीख जाता है: Grammar, दुनिया के Facts, लिखने का Style, और Reasoning patterns. इससे बनता है हमारा Base Model!',
        voiceStyle: `${BASE_STYLE} Celebratory synthesis.`,
      },
    ],
  },
  {
    id: 'fine-tuning-rlhf',
    chapterNumber: '08',
    paperLabel: 'Alignment',
    title: 'Fine-Tuning: Instruction Tuning & RLHF',
    hinglishSubtitle: 'Pre-training bhasha sikhata hai; Fine-tuning aur RLHF madadgar vyavhaar sikhate hain.',
    year: 'Stage 02',
    pdfPages: 'Pages 100–116',
    accentColor: '#10B981',
    keyTakeaway:
      'Instruction tuning teaches how to answer prompts; RLHF teaches which kind of answer humans prefer.',
    beats: [
      {
        id: 'm08_b1',
        sceneId: 'fine-tuning-rlhf',
        visualCue: 0,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'Pre-training = Language · Fine-tuning = Useful Behaviour',
        caption:
          'Base model sirf text aage badhata hai — use helpful assistant banane ke liye Fine-Tuning ki jaati hai.',
        voiceText:
          'Pre-training se model ko bhasha aa gayi, par useful vyavhaar ke liye Fine-tuning zaroori hai. Yeh base model ko sikhata hai ki instructions kaise follow karein, saaf jawab kaise dein, aur helpful kaise banein.',
        speechScript:
          'Pre-training से model को भाषा आ गई, पर useful व्यवहार के लिए Fine-tuning ज़रूरी है। यह base model को सिखाता है कि instructions कैसे follow करें, साफ़ जवाब कैसे दें, और helpful कैसे बनें।',
        voiceStyle: `${BASE_STYLE} Clear transition.`,
      },
      {
        id: 'm08_b2',
        sceneId: 'fine-tuning-rlhf',
        visualCue: 1,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: 'Step 1: Instruction → Good Answer Pairs',
        caption:
          'Instruction Tuning: Summarise, Translate aur Explain ke examples se base model fine-tuned assistant banta hai.',
        voiceText:
          'Step 1 hai Instruction Tuning: base model ko Summarise, Translate aur Explain jaise Instruction-Answer examples dikhaye jaate hain. Knowledge pehle se andar thi; yeh bas use sahi dhang se use karna sikhata hai.',
        speechScript:
          'Step 1 है Instruction Tuning: base model को Summarise, Translate और Explain जैसे Instruction-Answer examples दिखाए जाते हैं। Knowledge पहले से अंदर थी; यह बस उसे सही ढंग से use करना सिखाता है।',
        voiceStyle: `${BASE_STYLE} Structured instructional tone.`,
      },
      {
        id: 'm08_b3',
        sceneId: 'fine-tuning-rlhf',
        visualCue: 2,
        estimatedDurationSec: 17,
        keyFormulaOrTerm: 'Step 2: RLHF Reinforcement Loop',
        caption:
          'RLHF: Model kai options banata hai → Human rate karta hai → AI safe, polite aur preferred style seekhta hai.',
        voiceText:
          'Step 2 hai RLHF — Reinforcement Learning from Human Feedback! Model kai answers deta hai, humans best choose karte hain, aur AI safe, polite aur preferred patterns seekhta hai. Instruction tuning jawab sikhata hai, RLHF pasand!',
        speechScript:
          'Step 2 है RLHF — Reinforcement Learning from Human Feedback! Model कई answers देता है, humans best choose करते हैं, और AI safe, polite और preferred patterns सीखता है। Instruction tuning जवाब सिखाता है, RLHF पसंद!',
        voiceStyle: `${BASE_STYLE} Clear step-by-step RLHF flow.`,
      },
      {
        id: 'm08_b4',
        sceneId: 'fine-tuning-rlhf',
        visualCue: 3,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'Human Learning ↔ Machine Learning (2 Stages)',
        caption:
          'Insaan: pehle sun kar bolna, phir teacher ke feedback se saaf likhna. AI: pehle pre-training, phir fine-tuning!',
        voiceText:
          'Bilkul insaan ki tarah: pehle baccha sun kar bolna seekhta hai, phir teacher ke feedback se accha likhna. Waise hi AI pehle pre-training se bhasha seekhta hai, phir fine-tuning se clear answers dena!',
        speechScript:
          'बिल्कुल इंसान की तरह: पहले बच्चा सुन कर बोलना सीखता है, फिर teacher के feedback से अच्छा लिखना। वैसे ही AI पहले pre-training से भाषा सीखता है, फिर fine-tuning से clear answers देना!',
        voiceStyle: `${BASE_STYLE} Warm relatable parallel.`,
      },
    ],
  },
  {
    id: 'overfitting-generative',
    chapterNumber: '09',
    paperLabel: 'Capacity & Control',
    title: 'Overfitting, Generative AI & Classification',
    hinglishSubtitle: 'Badi bookshelf ke liye poori kitaabein chahiye — aur ~50k tokens se endless text nikalta hai.',
    year: 'Mechanics',
    pdfPages: 'Pages 117–125',
    accentColor: '#FB7185',
    keyTakeaway:
      'Big models without enough data overfit (memorise); fixed token sets generate endless outputs that can be constrained.',
    beats: [
      {
        id: 'm09_b1',
        sceneId: 'overfitting-generative',
        visualCue: 0,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'Big Model + Little Data = Overfitting (Memorising)',
        caption:
          'Zyada parameters matlab badi capacity — kam data dene par model examples rat leta hai (Overfitting) aur naye inputs par fail hota hai.',
        voiceText:
          'Bade models ko zyada data kyun chahiye? Sochiye ek badi bookshelf mein sirf do kitaabein hain! Zyada parameters aur kam data hone par model examples rat leta hai — ise Overfitting kehte hain — aur naye sawalon par fail ho jaata hai.',
        speechScript:
          'बड़े models को ज़्यादा data क्यों चाहिए? सोचिए एक बड़ी bookshelf में सिर्फ दो किताबें हैं! ज़्यादा parameters और कम data होने पर model examples रट लेता है — इसे Overfitting कहते हैं — और नए सवालों पर fail हो जाता है।',
        voiceStyle: `${BASE_STYLE} Clear visual analogy.`,
      },
      {
        id: 'm09_b2',
        sceneId: 'overfitting-generative',
        visualCue: 1,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: '26 Letters → Endless Books · ~50,000 Tokens → Endless Outputs',
        caption:
          'English ke 26 letters se har kitaab ban sakti hai; waise hi ~50k tokens se Answer, Summary, Translation, Code sab banta hai!',
        voiceText:
          'Jaise English ke sirf 26 letters se endless stories aur books ban sakti hain, waise hi LLM apni ~50,000 tokens ki fixed vocabulary se ek-ek token jod kar Answer, Summary, Translation aur Code sab generate kar deta hai!',
        speechScript:
          'जैसे English के सिर्फ 26 letters से endless stories और books बन सकती हैं, वैसे ही LLM अपनी लगभग 50,000 tokens की fixed vocabulary से एक-एक token जोड़ कर Answer, Summary, Translation और Code सब generate कर देता है!',
        voiceStyle: `${BASE_STYLE} Inspiring combinatorial intuition.`,
      },
      {
        id: 'm09_b3',
        sceneId: 'overfitting-generative',
        visualCue: 2,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: 'Constrain Prompt → "Answer only: SPAM or NOT SPAM"',
        caption:
          'Text complete karne wale LLM ko classifier kaise banayein? Prompt se output ko constrain karke!',
        voiceText:
          'Aur agar LLM ko fixed classifier banana ho? Hum prompt ko constrain kar dete hain: "Answer only: SPAM or NOT SPAM." Bas, text-completion model turant ek exact email classifier ban jaata hai!',
        speechScript:
          'और अगर LLM को fixed classifier बनाना हो? हम prompt को constrain कर देते हैं: "Answer only: SPAM or NOT SPAM." बस, text-completion model तुरंत एक exact email classifier बन जाता है!',
        voiceStyle: `${BASE_STYLE} Practical prompt insight.`,
      },
    ],
  },
  {
    id: 'foundation-hardware',
    chapterNumber: '10',
    paperLabel: 'Ecosystem & Compute',
    title: 'Foundation Models, LMMs, Training vs Inference & GPUs',
    hinglishSubtitle: 'Har LLM ek foundation model hai, LMM naye senses laata hai, aur 70B ko ~140 GB fast memory chahiye!',
    year: 'Scale',
    pdfPages: 'Pages 126–137',
    accentColor: '#FBBF24',
    keyTakeaway:
      'Training changes weights once; Inference freezes weights every chat and requires massive GPU memory.',
    beats: [
      {
        id: 'm10_b1',
        sceneId: 'foundation-hardware',
        visualCue: 0,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'Every LLM ⊂ Foundation Model (Adapted via Prompting / Fine-tuning)',
        caption:
          'Foundation Model ek base engine hai jo Q&A, Summary, Code, Images aur Data sab par adapt ho sakta hai.',
        voiceText:
          'Foundation Model ek bada base AI hai jo text, images aur code se seekh kar Prompting ya Fine-tuning se Q and A, coding aur image generation karta hai. Isliye har LLM foundation model hai, par har foundation model sirf LLM nahi!',
        speechScript:
          'Foundation Model एक बड़ा base AI है जो text, images और code से सीख कर Prompting या Fine-tuning से Q and A, coding और image generation करता है। इसलिए हर LLM foundation model है, पर हर foundation model सिर्फ LLM नहीं!',
        voiceStyle: `${BASE_STYLE} Clear taxonomy distinction.`,
      },
      {
        id: 'm10_b2',
        sceneId: 'foundation-hardware',
        visualCue: 1,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'LLM (Text → Text) vs LMM (Text + Image + Audio → Answer)',
        caption:
          'LMM (Large Multimodal Model) matlab ek LLM jiske paas aankh aur kaan — matlab zyada senses aa gaye hain!',
        voiceText:
          'Yehin aata hai LLM versus LMM: LLM mainly text par kaam karta hai, jabki LMM — Large Multimodal Model — text ke saath images aur audio bhi samajhta hai. Yani LMM ek aisa LLM hai jise extra senses mil gaye hain!',
        speechScript:
          'यहीं आता है LLM versus LMM: LLM mainly text पर काम करता है, जबकि LMM — Large Multimodal Model — text के साथ images और audio भी समझता है। यानी LMM एक ऐसा LLM है जिसे extra senses मिल गए हैं!',
        voiceStyle: `${BASE_STYLE} Friendly multimodal explanation.`,
      },
      {
        id: 'm10_b3',
        sceneId: 'foundation-hardware',
        visualCue: 2,
        estimatedDurationSec: 13,
        keyFormulaOrTerm: 'Training = Learning (Once) · Inference = Using (Frozen Weights)',
        caption:
          'Training mein parameters badalte hain (ek baar); Inference mein parameters frozen rehte hain (har chat mein).',
        voiceText:
          'Training aur Inference mein farq samjhiye: Training learning phase hai jo parameters badalti hai aur ek baar hoti hai. Inference matlab model use karna — yahan weights frozen rehte hain aur har chat mein chalta hai!',
        speechScript:
          'Training और Inference में फ़र्क समझिए: Training learning phase है जो parameters बदलती है और एक बार होती है। Inference मतलब model use करना — यहाँ weights frozen रहते हैं और हर chat में चलता है!',
        voiceStyle: `${BASE_STYLE} Crisp engineering contrast.`,
      },
      {
        id: 'm10_b4',
        sceneId: 'foundation-hardware',
        visualCue: 3,
        estimatedDurationSec: 17,
        keyFormulaOrTerm: '70B Parameters ≈ 140 GB Fast Memory → GPU Servers',
        caption:
          'Poora model fast memory mein rehna zaroori hai: 70B model ko ~140 GB VRAM chahiye, jo normal laptop mein nahi hoti.',
        voiceText:
          'Bade models ke liye tagda hardware kyun chahiye? Kyunki poora model fast memory mein rehna zaroori hai! Ek 70-billion model ko sirf weights rakhne ke liye kareeb 140 GB fast memory chahiye — isliye yeh bade GPU servers par chalte hain.',
        speechScript:
          'बड़े models के लिए तगड़ा hardware क्यों चाहिए? क्योंकि पूरा model fast memory में रहना ज़रूरी है! एक 70-billion model को सिर्फ weights रखने के लिए करीब 140 GB fast memory चाहिए — इसलिए यह बड़े GPU servers पर चलते हैं।',
        voiceStyle: `${BASE_STYLE} Analytical memory math.`,
      },
    ],
  },
  {
    id: 'end-to-end-pipeline',
    chapterNumber: '11',
    paperLabel: 'End-to-End Flow',
    title: 'The Whole Loop & What You Actually Talk To',
    hinglishSubtitle: 'Text in → Tokenise → Embed → Attention × N → Pick "Paris" → Loop; aur "Persistent Self" ka sach.',
    year: 'Live Loop',
    pdfPages: 'Pages 138–148',
    accentColor: '#818CF8',
    keyTakeaway:
      'Every token passes through Tokenise → Embed → Position + Attention×N → Unembed; each chat is stateless prediction.',
    beats: [
      {
        id: 'm11_b1',
        sceneId: 'end-to-end-pipeline',
        visualCue: 0,
        estimatedDurationSec: 15,
        keyFormulaOrTerm: '1. Tokenise → 2. Embed (464·3139·286·4881·318) → 3–4. Attention × N',
        caption:
          'Input "The capital of France is" tokenise aur embed hokar Attention × N layers mein refine hota hai.',
        voiceText:
          'Poora pipeline ek saath dekhte hain! Prompt "The capital of France is" pehle tokenise hokar IDs mein badalta hai aur embeddings milte hain. Phir position judti hai, aur Attention layers in vectors ko refine karti hain.',
        speechScript:
          'पूरा pipeline एक साथ देखते हैं! Prompt "The capital of France is" पहले tokenise होकर IDs में बदलता है और embeddings मिलते हैं। फिर position जुड़ती है, और Attention layers इन vectors को refine करती हैं।',
        voiceStyle: `${BASE_STYLE} Dynamic pipeline flow.`,
      },
      {
        id: 'm11_b2',
        sceneId: 'end-to-end-pipeline',
        visualCue: 1,
        estimatedDurationSec: 14,
        keyFormulaOrTerm: '5. Unembed → Pick "Paris" (71%) → Append & Repeat',
        caption:
          'Unembed karke "Paris" (71%) pick hota hai, sequence ke end mein judta hai, aur poori pipeline phir chalti hai!',
        voiceText:
          'Phir Step 5: Unembed karke top token "Paris" 71% ke saath pick hota hai! Ab is "Paris" ko wapas input ke end mein chipka kar poori 5 step pipeline agle token ke liye dobara chalai jaati hai.',
        speechScript:
          'फिर Step 5: Unembed करके top token "Paris" 71% के साथ pick होता है! अब इस "Paris" को वापस input के end में चिपका कर पूरी 5 step pipeline अगले token के लिए दोबारा चलाई जाती है।',
        voiceStyle: `${BASE_STYLE} Crisp loop climax.`,
      },
      {
        id: 'm11_b3',
        sceneId: 'end-to-end-pipeline',
        visualCue: 2,
        estimatedDurationSec: 17,
        keyFormulaOrTerm: 'Instructions + Conversation + Frozen Weights (No Persistent Self)',
        caption:
          'Aap kisi "magical mind" se nahi, ek stateless assistant predictor se baat kar rahe hain — bina system prompt ke identity bhi guess hoti hai.',
        voiceText:
          'Yaad rakhiye, LLM ka koi inner self nahi hai! Har chat mein bas instructions, current conversation aur frozen weights hote hain. Isliye bina system prompt ke "Who made you?" par woh training data se "ChatGPT by OpenAI" bhi guess kar sakta hai!',
        speechScript:
          'याद रखिए, LLM का कोई inner self नहीं है! हर chat में बस instructions, current conversation और frozen weights होते हैं। इसलिए बिना system prompt के "Who made you?" पर वो training data से "ChatGPT by OpenAI" भी guess कर सकता है!',
        voiceStyle: `${BASE_STYLE} Thoughtful demystifying insight.`,
      },
    ],
  },
  {
    id: 'realities-limits-recap',
    chapterNumber: '12',
    paperLabel: 'Limits & Reality',
    title: 'Hallucinations, Swiss-Cheese Limits & Final Summary',
    hinglishSubtitle: 'Confident jhooth, working memory, "strawberry" token trap — aur LLM kya hai aur kya nahi.',
    year: 'Summary',
    pdfPages: 'Pages 149–161',
    accentColor: '#F43F5E',
    keyTakeaway:
      'LLMs are steerable next-token predictors with Swiss-cheese blind spots—always verify or give them tools.',
    beats: [
      {
        id: 'm12_b1',
        sceneId: 'realities-limits-recap',
        visualCue: 0,
        estimatedDurationSec: 19,
        keyFormulaOrTerm: 'Hallucination: "Who will win IPL 2027?" → Confident Fabrication',
        caption:
          'Hallucination: plausible lagne wala galat jawab! Fix: "I don\'t know" sikhana ya Search / Docs / Code tools dena.',
        voiceText:
          'Pehli limit: Hallucination — matlab confident par galat jawab! Jaise "Who will win IPL 2027?" par model Mumbai Indians aur CSK ka fake final bana dega! Fix hai use "I don\'t know" sikhana, ya Search, Docs aur Code tools dena.',
        speechScript:
          'पहली limit: Hallucination — मतलब confident पर गलत जवाब! जैसे "Who will win IPL 2027?" पर model Mumbai Indians और CSK का fake final बना देगा! Fix है उसे "I don\'t know" सिखाना, या Search, Docs और Code tools देना।',
        voiceStyle: `${BASE_STYLE} Clear cautionary example.`,
      },
      {
        id: 'm12_b2',
        sceneId: 'realities-limits-recap',
        visualCue: 1,
        estimatedDurationSec: 17,
        keyFormulaOrTerm: 'Working Memory (Paste Chapter) + "strawberry" Token Trap',
        caption:
          'Weights dhundhli yaad hain; Context Window working memory hai ("Paste the chapter"). Token-level reading se "strawberry" count atak sakta hai!',
        voiceText:
          'Doosra: weights dhundhli yaad hain, par context window exact working memory — isliye chapter paste kijiye! Aur token chunks padhne ki wajah se "strawberry" mein "r" ginna atak sakta hai; exact kaam ke liye code tools lagaiye.',
        speechScript:
          'दूसरा: weights धुँधली याद हैं, पर context window exact working memory — इसलिए chapter paste कीजिए! और token chunks पढ़ने की वजह से "strawberry" में "r" गिनना अटक सकता है; exact काम के लिए code tools लगाइए।',
        voiceStyle: `${BASE_STYLE} Practical power-user guidance.`,
      },
      {
        id: 'm12_b3',
        sceneId: 'realities-limits-recap',
        visualCue: 2,
        estimatedDurationSec: 16,
        keyFormulaOrTerm: 'Swiss-Cheese Intelligence: Math Slip · Bad Counting · Fake Fact · Overconfident',
        caption:
          'Swiss-Cheese Intelligence: overall bahut shaktishali, par beech-beech mein achanak random blind spots!',
        voiceText:
          'Ise Swiss-Cheese Intelligence kehte hain! Overall LLM bahut powerful hai, par beech mein random holes hain: Math Slip, Bad Counting, Fake Fact, aur Overconfidence! Useful bahut hai, par blindly trust mat kijiye.',
        speechScript:
          'इसे Swiss-Cheese Intelligence कहते हैं! Overall LLM बहुत powerful है, पर बीच में random holes हैं: Math Slip, Bad Counting, Fake Fact, और Overconfidence! Useful बहुत है, पर blindly trust मत कीजिए।',
        voiceStyle: `${BASE_STYLE} Vivid Swiss-Cheese metaphor.`,
      },
      {
        id: 'm12_b4',
        sceneId: 'realities-limits-recap',
        visualCue: 3,
        estimatedDurationSec: 18,
        keyFormulaOrTerm: 'An LLM Is (Steerable Predictor) vs Is Not (Live DB / Calculator)',
        caption:
          'Final Recap: LLM ek steerable next-token predictor hai, live database ya self-checking calculator nahi — tools jodiye!',
        voiceText:
          'Final nichod: LLM learned weights par chalne wala steerable next-token predictor hai; woh koi live database, self-checking calculator ya private-data reader nahi hai. Exact ya current info ke liye verify kijiye ya tools jodiye. Thanks for watching, dosto!',
        speechScript:
          'Final निचोड़: LLM learned weights पर चलने वाला steerable next-token predictor है; वो कोई live database, self-checking calculator या private-data reader नहीं है। Exact या current info के लिए verify कीजिए या tools जोड़िए। Thanks for watching, दोस्तों!',
        voiceStyle: `${BASE_STYLE} Warm concluding summary.`,
      },
    ],
  },
];

export interface TimelineBeat extends LectureBeat {
  sceneIndex: number;
  globalIndex: number;
  startSec: number;
  endSec: number;
}

export const TIMELINE_BEATS: TimelineBeat[] = (() => {
  const result: TimelineBeat[] = [];
  let cursor = 0;
  LECTURE_SCENES.forEach((scene, sceneIndex) => {
    scene.beats.forEach((beat) => {
      const startSec = cursor;
      const endSec = cursor + beat.estimatedDurationSec;
      result.push({
        ...beat,
        sceneIndex,
        globalIndex: result.length,
        startSec,
        endSec,
      });
      cursor = endSec;
    });
  });
  return result;
})();

export const TOTAL_ESTIMATED_SECONDS = TIMELINE_BEATS.reduce(
  (sum, b) => sum + b.estimatedDurationSec,
  0,
);
