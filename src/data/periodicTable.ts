export interface Element {
  symbol: string;
  name: string;
  description: string;
  row: number;
  col: number; // 1-5
  family: Family;
  period: Period;
  timestamp?: string;
  realWorldExample: string;
}

export type Family = 'Reactive' | 'Retrieval' | 'Orchestration' | 'Validation' | 'Models';
export type Period = 'Primitives' | 'Compositions' | 'Deployment' | 'Emerging';

export const FAMILIES: { id: number; name: Family; description: string; color: string }[] = [
  { id: 1, name: 'Reactive', description: 'Elements that change output based on input or take action.', color: 'bg-red-100 text-red-900 border-red-300 hover:bg-red-200' },
  { id: 2, name: 'Retrieval', description: 'How AI remembers and searches.', color: 'bg-blue-100 text-blue-900 border-blue-300 hover:bg-blue-200' },
  { id: 3, name: 'Orchestration', description: 'Tools that tie multiple elements together.', color: 'bg-green-100 text-green-900 border-green-300 hover:bg-green-200' },
  { id: 4, name: 'Validation', description: 'Safety and quality control.', color: 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200' },
  { id: 5, name: 'Models', description: 'The foundational noble gases.', color: 'bg-purple-100 text-purple-900 border-purple-300 hover:bg-purple-200' },
];

export const PERIODS: { id: number; name: Period; description: string }[] = [
  { id: 1, name: 'Primitives', description: 'The atomic building blocks that cannot be broken down further.' },
  { id: 2, name: 'Compositions', description: 'Systems created by combining multiple primitives.' },
  { id: 3, name: 'Deployment', description: 'Tools and techniques used to put AI into actual production.' },
  { id: 4, name: 'Emerging', description: 'Rapidly evolving frontier technologies.' },
];

export const ELEMENTS: Element[] = [
  // Row 1: Primitives
  {
    symbol: 'Pr',
    name: 'Prompt',
    description: 'The core instruction given to an AI.',
    row: 1,
    col: 1,
    family: 'Reactive',
    period: 'Primitives',
    timestamp: '01:04',
    realWorldExample: 'Typing "Write a poem about rust" into ChatGPT.',
  },
  {
    symbol: 'Em',
    name: 'Embeddings',
    description: 'Numerical representations of meaning used for search.',
    row: 1,
    col: 2,
    family: 'Retrieval',
    period: 'Primitives',
    timestamp: '02:42',
    realWorldExample: 'Netflix knowing that if you like "Stranger Things", you might also like "Dark".',
  },
  {
    symbol: 'Lg',
    name: 'LLM',
    description: 'Large Language Models like GPT, Claude, or IBM Granite.',
    row: 1,
    col: 5,
    family: 'Models',
    period: 'Primitives',
    timestamp: '03:34',
    realWorldExample: 'GPT-4, Claude 3.5 Sonnet, Llama 3.',
  },

  // Row 2: Compositions
  {
    symbol: 'Fc',
    name: 'Function Calling',
    description: 'Allowing an LLM to call an external API (e.g., checking weather).',
    row: 2,
    col: 1,
    family: 'Reactive',
    period: 'Compositions',
    timestamp: '04:22',
    realWorldExample: 'A chatbot checking Google Calendar to see if you are free.',
  },
  {
    symbol: 'Vx',
    name: 'Vector DBs',
    description: 'Data stores optimized for semantic search using embeddings.',
    row: 2,
    col: 2,
    family: 'Retrieval',
    period: 'Compositions',
    timestamp: '06:00',
    realWorldExample: 'Pinecone or Milvus storing millions of document chunks.',
  },
  {
    symbol: 'Rg',
    name: 'RAG',
    description: 'Retrieval-Augmented Generation; using external data to ground AI answers.',
    row: 2,
    col: 3,
    family: 'Orchestration',
    period: 'Compositions',
    timestamp: '06:34',
    realWorldExample: 'Chatting with a PDF or your company wiki.',
  },
  {
    symbol: 'Gr',
    name: 'Guardrails',
    description: 'Runtime filters to ensure safety and prevent "garbage" output.',
    row: 2,
    col: 4,
    family: 'Validation',
    period: 'Compositions',
    timestamp: '07:26',
    realWorldExample: 'Preventing a bot from giving advice on how to build a bomb.',
  },
  {
    symbol: 'Mm',
    name: 'Multimodal',
    description: 'Models that can process images and audio as well as text.',
    row: 2,
    col: 5,
    family: 'Models',
    period: 'Compositions',
    timestamp: '08:00',
    realWorldExample: 'GPT-4o analyzing a photo of your fridge to suggest recipes.',
  },

  // Row 3: Deployment
  {
    symbol: 'Ag',
    name: 'Agents',
    description: 'Systems that use "Think-Act-Observe" loops to reach a goal autonomously.',
    row: 3,
    col: 1,
    family: 'Reactive',
    period: 'Deployment',
    timestamp: '05:18',
    realWorldExample: 'An AI that can "Plan a travel itinerary and book the flights" independently.',
  },
  {
    symbol: 'Ft',
    name: 'Fine-tuning',
    description: 'Adapting a base model by training it on specific data or domains.',
    row: 3,
    col: 2,
    family: 'Retrieval',
    period: 'Deployment',
    timestamp: '08:31',
    realWorldExample: 'Training a model specifically to write code in a proprietary language.',
  },
  {
    symbol: 'Fw',
    name: 'Frameworks',
    description: 'Platforms like LangChain that tie everything together.',
    row: 3,
    col: 3,
    family: 'Orchestration',
    period: 'Deployment',
    timestamp: '09:10',
    realWorldExample: 'LangChain, LlamaIndex, or Microsoft Semantic Kernel.',
  },
  {
    symbol: 'Rt',
    name: 'Red Teaming',
    description: 'Adversarial testing to try and break the AI (jailbreaks, prompt injection).',
    row: 3,
    col: 4,
    family: 'Validation',
    period: 'Deployment',
    timestamp: '09:30',
    realWorldExample: 'Hiring hackers to try and make your chatbot say offensive things.',
  },
  {
    symbol: 'Sm',
    name: 'Small Models',
    description: 'Distilled specialized models that are fast and cheap.',
    row: 3,
    col: 5,
    family: 'Models',
    period: 'Deployment',
    timestamp: '09:55',
    realWorldExample: 'Phi-3 or Gemma running directly on a smartphone.',
  },

  // Row 4: Emerging
  {
    symbol: 'Ma',
    name: 'Multi-Agent',
    description: 'Multiple AIs debating, collaborating, and specializing to solve complex problems.',
    row: 4,
    col: 1,
    family: 'Reactive',
    period: 'Emerging',
    timestamp: '10:00',
    realWorldExample: 'A "Writer" agent and a "Critique" agent working together to write an article.',
  },
  {
    symbol: 'Sy',
    name: 'Synthetic Data',
    description: 'Using AI to generate training data for AI.',
    row: 4,
    col: 2,
    family: 'Retrieval',
    period: 'Emerging',
    timestamp: '10:45',
    realWorldExample: 'Using a big model to generate millions of coding problems to train a smaller model.',
  },
  {
    symbol: 'In',
    name: 'Interpretability',
    description: 'Understanding why a model does what it does; peeking inside the black box.',
    row: 4,
    col: 4,
    family: 'Validation',
    period: 'Emerging',
    timestamp: '11:51',
    realWorldExample: 'Anthropic\'s research on mapping specific neurons to concepts like "Golden Gate Bridge".',
  },
  {
    symbol: 'Th',
    name: 'Thinking Models',
    description: 'Models that use "test-time compute" to reason before answering.',
    row: 4,
    col: 5,
    family: 'Models',
    period: 'Emerging',
    timestamp: '12:08',
    realWorldExample: 'OpenAI o1 series that "thinks" for seconds before answering math problems.',
  },
];
