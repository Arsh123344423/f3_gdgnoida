import type { LapConfig, LapKind } from './types';

export interface McqQuestionDef {
  id: string;
  type: 'words' | 'picture' | 'tf';
  prompt: string;
  svg?: string;
  options: string[];
  answer: number;
}

export interface OrderQuestionDef {
  id: string;
  type: 'order';
  prompt: string;
  items: string[];
}

export type QuestionDef = McqQuestionDef | OrderQuestionDef;

export interface HydratedDeckQuestion {
  id: string;
  instanceId: string;
  lap: number;
  lapName: string;
  lapKind: LapKind;
  type: LapKind;
  prompt: string;
  svg?: string;
  options?: string[];
  answer?: number;
  items?: string[];
  shuffledItems?: { label: string; canonicalIndex: number }[];
}

export function defaultLapName(kind: LapKind, idx: number): string {
  if (idx === 0 && kind === 'words') return 'The Straights';
  if (idx === 1 && kind === 'picture') return 'The Sectors';
  if (idx === 2 && kind === 'order') return 'Twisty Turns';
  const fallback: Record<LapKind, string> = {
    words: 'Text Sprint',
    picture: 'Visual Sector',
    order: 'Order Chicane',
    tf: 'Quick Check'
  };
  return fallback[kind] || `Lap ${idx + 1}`;
}

/*
 * Design rules used for every question below:
 *  - Banks are ordered EASY -> HARD, because buildRaceDeck() takes questions in order.
 *    The first N of each bank are what a default race uses; the rest are spares.
 *  - Options are short (this is a phone, and it is a fastest-finger race) and similar in
 *    length, so the correct answer is never "the long one".
 *  - Correct answers are spread across A/B/C/D.
 *  - Wrong answers are plausible, but exactly one option is defensible.
 */
export const QUESTION_BANK: {
  words: McqQuestionDef[];
  picture: McqQuestionDef[];
  order: OrderQuestionDef[];
  tf: McqQuestionDef[];
} = {
  // 14 text MCQs (10 used by default, 4 spare)
  words: [
    {
      id: 'w1',
      type: 'words',
      prompt: 'Which Python library is the standard for labelled tabular data (DataFrames)?',
      options: ['NumPy', 'Matplotlib', 'pandas', 'Flask'],
      answer: 2
    },
    {
      id: 'w2',
      type: 'words',
      prompt: 'Showing an LLM a few worked input → output examples inside the prompt is called…',
      options: ['Few-shot prompting', 'Fine-tuning', 'Distillation', 'Quantization'],
      answer: 0
    },
    {
      id: 'w3',
      type: 'words',
      prompt: 'Which SQL clause filters groups AFTER GROUP BY has aggregated them?',
      options: ['WHERE', 'ORDER BY', 'LIMIT', 'HAVING'],
      answer: 3
    },
    {
      id: 'w4',
      type: 'words',
      prompt: 'Which of these is a supervised learning task?',
      options: [
        'Grouping customers with K-Means',
        'Predicting prices from labelled sales',
        'Compressing features with PCA',
        'Finding topics in unlabelled text'
      ],
      answer: 1
    },
    {
      id: 'w5',
      type: 'words',
      prompt: 'Only 0.5% of transactions are fraud. Which metric is NOT fooled by that imbalance?',
      options: ['Accuracy', 'Mean absolute error', 'PR-AUC', 'Training loss'],
      answer: 2
    },
    {
      id: 'w6',
      type: 'words',
      prompt: 'Sampling an LLM with temperature above 1.0 does what to the next-token distribution?',
      options: [
        'Flattens it: rare tokens get likelier',
        'Sharpens it: the top token dominates',
        'Removes the softmax layer entirely',
        'Freezes the weights during sampling'
      ],
      answer: 0
    },
    {
      id: 'w7',
      type: 'words',
      prompt: 'In LoRA fine-tuning, what is actually trained?',
      options: [
        'All base model weights',
        'Only the tokenizer vocabulary',
        'Only the output softmax layer',
        'Small low-rank adapter matrices'
      ],
      answer: 3
    },
    {
      id: 'w8',
      type: 'words',
      prompt: 'What does KV caching save during LLM decoding?',
      options: [
        'Gradient computation in training',
        'Recomputing past keys and values',
        'Tokenizer lookups on every step',
        'Disk space for saved checkpoints'
      ],
      answer: 1
    },
    {
      id: 'w9',
      type: 'words',
      prompt: 'Why does attention divide QKᵀ by √d_k?',
      options: [
        'Stop big dot products saturating softmax',
        'Inject token position information',
        'Normalise activations across the batch',
        'Tie the Q and K weight matrices'
      ],
      answer: 0
    },
    {
      id: 'w10',
      type: 'words',
      prompt: 'Which RAG technique matches on small chunks but hands the LLM the larger parent section?',
      options: ['HyDE retrieval', 'Cross-encoder reranking', 'Parent-document retrieval', 'Hybrid BM25 search'],
      answer: 2
    },
    {
      id: 'w11',
      type: 'words',
      prompt: 'In an HNSW vector index, raising efSearch at query time gives you…',
      options: [
        'A smaller index on disk',
        'Faster index building',
        'Exact keyword matching',
        'Better recall, slower queries'
      ],
      answer: 3
    },
    {
      id: 'w12',
      type: 'words',
      prompt: 'In RLHF, what does the reward model learn from?',
      options: [
        'Unit-test pass rates only',
        'Human rankings of responses',
        'Next-token loss on web text',
        'GPU utilisation telemetry'
      ],
      answer: 1
    },
    {
      id: 'w13',
      type: 'words',
      prompt: 'FlashAttention is faster mainly because it…',
      options: [
        'Skips storing the N×N matrix in HBM',
        'Uses fewer attention heads per layer',
        'Drops the softmax step altogether',
        'Approximates attention by sampling'
      ],
      answer: 0
    },
    {
      id: 'w14',
      type: 'words',
      prompt: 'A Mixture-of-Experts model saves compute per token because…',
      options: [
        'Every expert runs at 4-bit',
        'Experts are merged at inference',
        'A router activates only a few experts',
        'Experts are chosen per user, not per token'
      ],
      answer: 2
    }
  ],

  // 10 image MCQs, easy -> hard. SVGs are unchanged; prompts and options are tightened.
  picture: [
    {
      id: 'p5',
      type: 'picture',
      prompt: 'How many HIDDEN layers does this feedforward network have?',
      svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Neural network with 3 input nodes, two columns of 4 hidden nodes, and 2 output nodes">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <g stroke="#2B3242" stroke-width="1">
          <line x1="60" y1="45" x2="140" y2="30"/><line x1="60" y1="45" x2="140" y2="60"/><line x1="60" y1="45" x2="140" y2="90"/><line x1="60" y1="45" x2="140" y2="120"/>
          <line x1="60" y1="75" x2="140" y2="30"/><line x1="60" y1="75" x2="140" y2="60"/><line x1="60" y1="75" x2="140" y2="90"/><line x1="60" y1="75" x2="140" y2="120"/>
          <line x1="60" y1="105" x2="140" y2="30"/><line x1="60" y1="105" x2="140" y2="60"/><line x1="60" y1="105" x2="140" y2="90"/><line x1="60" y1="105" x2="140" y2="120"/>
          <line x1="140" y1="30" x2="220" y2="30"/><line x1="140" y1="30" x2="220" y2="60"/><line x1="140" y1="60" x2="220" y2="60"/><line x1="140" y1="60" x2="220" y2="90"/>
          <line x1="140" y1="90" x2="220" y2="90"/><line x1="140" y1="90" x2="220" y2="120"/><line x1="140" y1="120" x2="220" y2="90"/><line x1="140" y1="120" x2="220" y2="120"/>
          <line x1="220" y1="30" x2="300" y2="60"/><line x1="220" y1="60" x2="300" y2="60"/><line x1="220" y1="90" x2="300" y2="90"/><line x1="220" y1="120" x2="300" y2="90"/>
        </g>
        <g fill="#4285F4"><circle cx="60" cy="45" r="9"/><circle cx="60" cy="75" r="9"/><circle cx="60" cy="105" r="9"/></g>
        <g fill="#1E2433" stroke="#9CA3B4" stroke-width="1.2">
          <circle cx="140" cy="30" r="9"/><circle cx="140" cy="60" r="9"/><circle cx="140" cy="90" r="9"/><circle cx="140" cy="120" r="9"/>
          <circle cx="220" cy="30" r="9"/><circle cx="220" cy="60" r="9"/><circle cx="220" cy="90" r="9"/><circle cx="220" cy="120" r="9"/>
        </g>
        <g fill="#34A853"><circle cx="300" cy="60" r="9"/><circle cx="300" cy="90" r="9"/></g>
        <text x="60" y="142" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace">IN</text>
        <text x="300" y="142" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace">OUT</text>
      </svg>`,
      options: ['1', '2', '3', '4'],
      answer: 1
    },
    {
      id: 'p4',
      type: 'picture',
      prompt: 'Which activation function is this? (slope 0.01 for x < 0, slope 1 for x > 0)',
      svg: `<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Piecewise linear activation with slight negative slope for x less than 0 and slope 1 for x greater than 0">
        <rect x="0" y="0" width="360" height="140" rx="8" fill="#0B0D12"/>
        <line x1="180" y1="14" x2="180" y2="126" stroke="#2B3242" stroke-width="1.2"/>
        <line x1="30" y1="90" x2="330" y2="90" stroke="#2B3242" stroke-width="1.2"/>
        <polyline points="46,104 180,90 296,22" fill="none" stroke="#4285F4" stroke-width="2.8"/>
        <circle cx="180" cy="90" r="3.5" fill="#FBBC04"/>
        <text x="72" y="82" fill="#9CA3B4" font-size="10" font-family="monospace">slope = 0.01</text>
        <text x="255" y="42" fill="#4285F4" font-size="10" font-family="monospace">slope = 1.0</text>
      </svg>`,
      options: ['Sigmoid', 'Step function', 'Softmax', 'Leaky ReLU'],
      answer: 3
    },
    {
      id: 'p2',
      type: 'picture',
      prompt: 'What is this spam filter’s PRECISION?',
      svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Confusion matrix: TP=40, FP=10, FN=20, TN=130">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <text x="154" y="20" fill="#9CA3B4" font-size="10" font-family="monospace">PREDICTED +</text>
        <text x="250" y="20" fill="#9CA3B4" font-size="10" font-family="monospace">PREDICTED -</text>
        <text x="22" y="64" fill="#9CA3B4" font-size="10" font-family="monospace">ACTUAL +</text>
        <text x="22" y="114" fill="#9CA3B4" font-size="10" font-family="monospace">ACTUAL -</text>
        <rect x="138" y="30" width="92" height="48" rx="4" fill="#13251B" stroke="#34A853" stroke-width="1.2"/>
        <text x="184" y="54" text-anchor="middle" fill="#F5F7FA" font-size="15" font-weight="bold" font-family="monospace">TP: 40</text>
        <text x="184" y="69" text-anchor="middle" fill="#34A853" font-size="9" font-family="monospace">Hit</text>
        <rect x="238" y="30" width="92" height="48" rx="4" fill="#1A1D26" stroke="#2B3242" stroke-width="1"/>
        <text x="284" y="54" text-anchor="middle" fill="#F5F7FA" font-size="15" font-weight="bold" font-family="monospace">FN: 20</text>
        <text x="284" y="69" text-anchor="middle" fill="#9CA3B4" font-size="9" font-family="monospace">Miss</text>
        <rect x="138" y="84" width="92" height="48" rx="4" fill="#2A1617" stroke="#EA4335" stroke-width="1.2"/>
        <text x="184" y="108" text-anchor="middle" fill="#F5F7FA" font-size="15" font-weight="bold" font-family="monospace">FP: 10</text>
        <text x="184" y="123" text-anchor="middle" fill="#EA4335" font-size="9" font-family="monospace">False Alarm</text>
        <rect x="238" y="84" width="92" height="48" rx="4" fill="#1A1D26" stroke="#2B3242" stroke-width="1"/>
        <text x="284" y="108" text-anchor="middle" fill="#F5F7FA" font-size="15" font-weight="bold" font-family="monospace">TN: 130</text>
        <text x="284" y="123" text-anchor="middle" fill="#9CA3B4" font-size="9" font-family="monospace">Clear</text>
      </svg>`,
      options: ['66.7% (40 / 60)', '80.0% (40 / 50)', '85.0% (170 / 200)', '20.0% (10 / 50)'],
      answer: 1
    },
    {
      id: 'p1',
      type: 'picture',
      prompt: 'What does this loss curve show after epoch 6?',
      svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Training loss falling while validation loss rises after epoch 6">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <line x1="42" y1="20" x2="42" y2="122" stroke="#2B3242" stroke-width="1.5"/>
        <line x1="42" y1="122" x2="338" y2="122" stroke="#2B3242" stroke-width="1.5"/>
        <line x1="186" y1="22" x2="186" y2="122" stroke="#FBBC04" stroke-width="1" stroke-dasharray="4 4"/>
        <text x="192" y="34" fill="#FBBC04" font-size="10" font-family="monospace">Epoch 6</text>
        <path d="M 48 32 Q 130 92 330 112" fill="none" stroke="#4285F4" stroke-width="2.5"/>
        <path d="M 48 38 Q 135 88 186 76 T 330 34" fill="none" stroke="#EA4335" stroke-width="2.5"/>
        <text x="248" y="104" fill="#4285F4" font-size="10" font-family="sans-serif">Train loss</text>
        <text x="256" y="48" fill="#EA4335" font-size="10" font-family="sans-serif">Val loss</text>
        <text x="12" y="72" fill="#7D8596" font-size="9" font-family="monospace" transform="rotate(-90 12 72)">LOSS</text>
        <text x="172" y="140" fill="#7D8596" font-size="9" font-family="monospace">EPOCHS</text>
      </svg>`,
      options: [
        'Overfitting after epoch 6',
        'Underfitting from heavy L2',
        'Vanishing gradients',
        'Data leakage into validation'
      ],
      answer: 0
    },
    {
      id: 'p8',
      type: 'picture',
      prompt: 'Dots are repeated model predictions; the centre is the true value. Diagnosis?',
      svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Target bullseye with dots tightly clustered together in the upper right away from center">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <circle cx="180" cy="75" r="56" fill="none" stroke="#2B3242" stroke-width="1.5"/>
        <circle cx="180" cy="75" r="38" fill="none" stroke="#2B3242" stroke-width="1.5"/>
        <circle cx="180" cy="75" r="20" fill="none" stroke="#34A853" stroke-width="1.5"/>
        <circle cx="180" cy="75" r="4" fill="#34A853"/>
        <circle cx="212" cy="40" r="3.5" fill="#FBBC04"/>
        <circle cx="218" cy="45" r="3.5" fill="#FBBC04"/>
        <circle cx="209" cy="48" r="3.5" fill="#FBBC04"/>
        <circle cx="216" cy="36" r="3.5" fill="#FBBC04"/>
        <circle cx="222" cy="41" r="3.5" fill="#FBBC04"/>
        <text x="242" y="34" fill="#FBBC04" font-size="10" font-family="monospace">predictions</text>
        <text x="180" y="143" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace">TRUE VALUE AT CENTER</text>
      </svg>`,
      options: [
        'Low bias, high variance',
        'High bias, high variance',
        'Low bias, low variance',
        'High bias, low variance'
      ],
      answer: 3
    },
    {
      id: 'p6',
      type: 'picture',
      prompt: 'Compared with Model B, what does the blue curve (Model A) show?',
      svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ROC curve comparing Model A AUC 0.92 above Model B AUC 0.71 and diagonal random baseline">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <line x1="60" y1="18" x2="60" y2="122" stroke="#2B3242" stroke-width="1.5"/>
        <line x1="60" y1="122" x2="310" y2="122" stroke="#2B3242" stroke-width="1.5"/>
        <line x1="60" y1="122" x2="310" y2="18" stroke="#636B7D" stroke-width="1.2" stroke-dasharray="4 4"/>
        <path d="M 60 122 Q 72 26 310 18" fill="none" stroke="#4285F4" stroke-width="2.8"/>
        <path d="M 60 122 Q 130 62 310 18" fill="none" stroke="#FBBC04" stroke-width="2.2"/>
        <text x="108" y="38" fill="#4285F4" font-size="10" font-family="monospace">Model A (0.92)</text>
        <text x="172" y="72" fill="#FBBC04" font-size="10" font-family="monospace">Model B (0.71)</text>
        <text x="185" y="140" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace">FALSE POSITIVE RATE</text>
        <text x="20" y="72" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace" transform="rotate(-90 20 72)">TPR</text>
      </svg>`,
      options: [
        'Higher TPR at the same FPR',
        'Worse than random guessing',
        'Model B never misses a positive',
        'Both separate classes equally'
      ],
      answer: 0
    },
    {
      id: 'p7',
      type: 'picture',
      prompt: 'Why does the red gradient-descent path overshoot and diverge?',
      svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quadratic loss bowl with red zig-zagging arrows climbing upward out of the minimum">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <path d="M 60 22 Q 180 198 300 22" fill="none" stroke="#3B4354" stroke-width="2"/>
        <polyline points="168,108 205,94 134,82 238,56 96,36" fill="none" stroke="#EA4335" stroke-width="2.3"/>
        <circle cx="168" cy="108" r="3.5" fill="#EA4335"/>
        <circle cx="96" cy="36" r="4" fill="#EA4335"/>
        <text x="180" y="136" text-anchor="middle" fill="#7D8596" font-size="9" font-family="monospace">WEIGHT w (minimum at center)</text>
        <text x="242" y="42" fill="#EA4335" font-size="10" font-family="monospace">diverging!</text>
      </svg>`,
      options: [
        'Batch size is too large',
        'Weight decay is zero',
        'Learning rate is too high',
        'Too many dropout layers'
      ],
      answer: 2
    },
    {
      id: 'p9',
      type: 'picture',
      prompt: 'Why do these RAG chunks share the amber overlap?',
      svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Document split into Chunk 1 and Chunk 2 sharing an amber overlapping token window">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <rect x="24" y="24" width="312" height="26" rx="4" fill="#151821" stroke="#2B3242"/>
        <text x="180" y="41" text-anchor="middle" fill="#9CA3B4" font-size="10" font-family="monospace">SOURCE DOCUMENT (1,000 TOKENS)</text>
        <rect x="24" y="68" width="186" height="32" rx="4" fill="#131E33" stroke="#4285F4"/>
        <text x="98" y="88" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="monospace">CHUNK 1</text>
        <rect x="150" y="96" width="186" height="32" rx="4" fill="#13251B" stroke="#34A853"/>
        <text x="260" y="116" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="monospace">CHUNK 2</text>
        <rect x="150" y="68" width="60" height="60" rx="3" fill="#FBBC04" fill-opacity="0.24" stroke="#FBBC04" stroke-dasharray="3 2"/>
        <text x="180" y="143" text-anchor="middle" fill="#FBBC04" font-size="9.5" font-family="monospace">OVERLAP (50 tokens)</text>
      </svg>`,
      options: [
        'Encrypt PII in the vector store',
        'Double the embedding dimensions',
        'Skip the similarity search step',
        'Keep context across the boundary'
      ],
      answer: 3
    },
    {
      id: 'p3',
      type: 'picture',
      prompt: 'What happens at the missing step [ ? ] in this agent tool-calling loop?',
      svg: `<svg viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prompt to Model Decision to Unknown Stage back to Final Answer">
        <rect x="0" y="0" width="360" height="140" rx="8" fill="#0B0D12"/>
        <rect x="14" y="46" width="70" height="42" rx="6" fill="#151821" stroke="#2E3648"/>
        <text x="49" y="71" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="sans-serif">User Prompt</text>
        <line x1="84" y1="67" x2="104" y2="67" stroke="#636B7D" stroke-width="1.5"/>
        <polygon points="104,63 111,67 104,71" fill="#636B7D"/>
        <rect x="112" y="46" width="76" height="42" rx="6" fill="#151821" stroke="#4285F4"/>
        <text x="150" y="64" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="sans-serif">LLM Emits</text>
        <text x="150" y="78" text-anchor="middle" fill="#4285F4" font-size="10" font-family="monospace">tool_call</text>
        <line x1="188" y1="67" x2="208" y2="67" stroke="#636B7D" stroke-width="1.5"/>
        <polygon points="208,63 215,67 208,71" fill="#636B7D"/>
        <rect x="216" y="46" width="70" height="42" rx="6" fill="#231D0E" stroke="#FBBC04"/>
        <text x="251" y="71" text-anchor="middle" fill="#FBBC04" font-size="13" font-weight="bold" font-family="monospace">[ ? ]</text>
        <path d="M 251 88 L 251 114 L 150 114 L 150 93" fill="none" stroke="#34A853" stroke-width="1.5"/>
        <polygon points="146,95 150,88 154,95" fill="#34A853"/>
        <text x="200" y="128" text-anchor="middle" fill="#34A853" font-size="9" font-family="monospace">tool_response</text>
        <rect x="300" y="46" width="48" height="42" rx="6" fill="#151821" stroke="#2E3648"/>
        <text x="324" y="65" text-anchor="middle" fill="#F5F7FA" font-size="9" font-family="sans-serif">Final</text>
        <text x="324" y="78" text-anchor="middle" fill="#F5F7FA" font-size="9" font-family="sans-serif">Reply</text>
      </svg>`,
      options: [
        'Re-tokenize the system prompt',
        'Fine-tune the adapter weights',
        'The app executes the function',
        'Rebuild the vector index'
      ],
      answer: 2
    },
    {
      id: 'p10',
      type: 'picture',
      prompt: 'This split turns a 50/50 node (Gini 0.50) into two pure leaves (Gini 0.00). What is the Gini reduction?',
      svg: `<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decision tree root with Gini 0.50 splitting evenly into Left leaf Gini 0.00 and Right leaf Gini 0.00">
        <rect x="0" y="0" width="360" height="150" rx="8" fill="#0B0D12"/>
        <rect x="115" y="16" width="130" height="38" rx="6" fill="#151821" stroke="#4285F4"/>
        <text x="180" y="33" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="monospace">n=100 (50+, 50-)</text>
        <text x="180" y="47" text-anchor="middle" fill="#FBBC04" font-size="10" font-family="monospace">Gini = 0.50</text>
        <line x1="150" y1="54" x2="90" y2="90" stroke="#636B7D" stroke-width="1.5"/>
        <line x1="210" y1="54" x2="270" y2="90" stroke="#636B7D" stroke-width="1.5"/>
        <rect x="26" y="90" width="128" height="40" rx="6" fill="#13251B" stroke="#34A853"/>
        <text x="90" y="108" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="monospace">n=50 (50+, 0-)</text>
        <text x="90" y="122" text-anchor="middle" fill="#34A853" font-size="10" font-family="monospace">Gini = 0.00</text>
        <rect x="206" y="90" width="128" height="40" rx="6" fill="#13251B" stroke="#34A853"/>
        <text x="270" y="108" text-anchor="middle" fill="#F5F7FA" font-size="10" font-family="monospace">n=50 (0+, 50-)</text>
        <text x="270" y="122" text-anchor="middle" fill="#34A853" font-size="10" font-family="monospace">Gini = 0.00</text>
      </svg>`,
      options: ['0.00', '0.25', '0.50', '1.00'],
      answer: 2
    }
  ],

  // 7 ordering questions (5 used by default, 2 spare). Items are listed in the CORRECT order;
  // the game shuffles them per question.
  order: [
    {
      id: 'o1',
      type: 'order',
      prompt: 'Put the standard machine learning workflow in order:',
      items: [
        'Collect raw data',
        'Clean and split the data',
        'Train a model',
        'Evaluate on the held-out test set',
        'Deploy and monitor'
      ]
    },
    {
      id: 'o2',
      type: 'order',
      prompt: 'Order one neural-network training step:',
      items: [
        'Forward pass',
        'Compute the loss',
        'Backward pass (gradients)',
        'Optimizer updates the weights'
      ]
    },
    {
      id: 'o3',
      type: 'order',
      prompt: 'Order a RAG request from question to answer:',
      items: [
        'Embed the user query',
        'Retrieve top-k chunks from the vector store',
        'Add the chunks to the prompt',
        'LLM writes a grounded answer'
      ]
    },
    {
      id: 'o4',
      type: 'order',
      prompt: 'Order how SQL logically executes these clauses:',
      items: ['FROM', 'WHERE', 'GROUP BY', 'SELECT', 'ORDER BY']
    },
    {
      id: 'o5',
      type: 'order',
      prompt: 'Order the stages of building an aligned LLM:',
      items: [
        'Pre-train on web-scale text',
        'Supervised fine-tune on instruction pairs',
        'Train a reward model on human rankings',
        'Optimise the policy with RL (RLHF)'
      ]
    },
    {
      id: 'o6',
      type: 'order',
      prompt: 'Order one tool-calling round trip in an AI agent:',
      items: [
        'User sends a prompt',
        'Model emits a function call',
        'App executes the function',
        'Result is sent back to the model',
        'Model writes the final answer'
      ]
    },
    {
      id: 'o7',
      type: 'order',
      prompt: 'Order a single self-attention pass:',
      items: [
        'Project inputs into Q, K and V',
        'Score with QKᵀ / √d_k',
        'Softmax into attention weights',
        'Take the weighted sum of V'
      ]
    }
  ],

  // 8 spare True/False questions (used if the host adds a "Quick Check" lap)
  tf: [
    {
      id: 't1',
      type: 'tf',
      prompt: 'True or False: Sampling temperature above 1.0 flattens the token distribution, so unlikely tokens become more probable.',
      options: ['True', 'False'],
      answer: 0
    },
    {
      id: 't2',
      type: 'tf',
      prompt: 'True or False: Cosine similarity changes when you scale an embedding vector to twice its length.',
      options: ['True', 'False'],
      answer: 1
    },
    {
      id: 't3',
      type: 'tf',
      prompt: 'True or False: Fitting a feature scaler on the full dataset before the train/test split causes data leakage.',
      options: ['True', 'False'],
      answer: 0
    },
    {
      id: 't4',
      type: 'tf',
      prompt: 'True or False: Standard dropout is still active when you run a trained model for inference.',
      options: ['True', 'False'],
      answer: 1
    },
    {
      id: 't5',
      type: 'tf',
      prompt: 'True or False: Training for more epochs can never hurt validation performance.',
      options: ['True', 'False'],
      answer: 1
    },
    {
      id: 't6',
      type: 'tf',
      prompt: 'True or False: A model that always predicts the majority class can score 99% accuracy on a 99/1 imbalanced dataset.',
      options: ['True', 'False'],
      answer: 0
    },
    {
      id: 't7',
      type: 'tf',
      prompt: 'True or False: BM25 ranks documents using keyword statistics, not embeddings.',
      options: ['True', 'False'],
      answer: 0
    },
    {
      id: 't8',
      type: 'tf',
      prompt: 'True or False: A Transformer gives the word "bank" the same vector in "river bank" and "bank loan".',
      options: ['True', 'False'],
      answer: 1
    }
  ]
};

/*
 * Buzzer prompts are SPOKEN answers, so each one is short with a single clear answer.
 * The `hint` is what the host sees and what is revealed on the big screen.
 * First 4 are used by default (easy -> medium); the rest are harder tie-breakers.
 */
export const BUZZER_PROMPTS = [
  {
    id: 'b1',
    prompt: 'What does GPT stand for?',
    hint: 'Generative Pre-trained Transformer'
  },
  {
    id: 'b2',
    prompt: 'Which SQL keyword removes duplicate rows from a result?',
    hint: 'DISTINCT'
  },
  {
    id: 'b3',
    prompt: 'Which metric is the harmonic mean of precision and recall?',
    hint: 'F1 score'
  },
  {
    id: 'b4',
    prompt: 'A model that memorises its training data but fails on new data is…?',
    hint: 'Overfitting'
  },
  {
    id: 'b5',
    prompt: 'Which popular optimizer’s name comes from "Adaptive Moment Estimation"?',
    hint: 'Adam'
  },
  {
    id: 'b6',
    prompt: 'Name the 2017 Google paper that introduced the Transformer.',
    hint: 'Attention Is All You Need'
  },
  {
    id: 'b7',
    prompt: 'What is the name of Google’s open-weights model family built from Gemini research?',
    hint: 'Gemma'
  },
  {
    id: 'b8',
    prompt: 'In attention, what do Q, K and V stand for?',
    hint: 'Query, Key, Value'
  }
];

function createShuffledOrder(items: string[], seedStr: string): { label: string; canonicalIndex: number }[] {
  const indexed = items.map((label, canonicalIndex) => ({ label, canonicalIndex }));
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = indexed.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  const same = indexed.every((item, idx) => item.canonicalIndex === idx);
  if (same && indexed.length > 1) {
    [indexed[0], indexed[1]] = [indexed[1], indexed[0]];
  }
  return indexed;
}

export function buildRaceDeck(lapsConfig: LapConfig[]): HydratedDeckQuestion[] {
  const deck: HydratedDeckQuestion[] = [];
  const usedIds = new Set<string>();

  lapsConfig.forEach((lap, idx) => {
    const lapNumber = idx + 1;
    const lapName = (lap.name || '').trim() || defaultLapName(lap.kind, idx);
    const pool = QUESTION_BANK[lap.kind] || QUESTION_BANK.words;
    let picked = 0;

    for (let i = 0; i < lap.count; i++) {
      let candidate = pool.find((q) => !usedIds.has(q.id));
      if (!candidate) {
        candidate = pool[i % pool.length];
      }
      usedIds.add(candidate.id);
      picked++;
      const instanceId = `L${lapNumber}-Q${picked}-${candidate.id}`;
      if (candidate.type === 'order') {
        deck.push({
          id: candidate.id,
          instanceId,
          lap: lapNumber,
          lapName,
          lapKind: lap.kind,
          type: 'order',
          prompt: candidate.prompt,
          items: candidate.items,
          shuffledItems: createShuffledOrder(candidate.items, instanceId)
        });
      } else {
        deck.push({
          id: candidate.id,
          instanceId,
          lap: lapNumber,
          lapName,
          lapKind: lap.kind,
          type: candidate.type,
          prompt: candidate.prompt,
          svg: candidate.svg,
          options: candidate.options,
          answer: candidate.answer
        });
      }
    }
  });

  return deck;
}