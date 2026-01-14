export interface PresentationStep {
  element: string; // Symbol
  title: string;
  description: string;
  whyHere?: string; // "Why is it in this group/row?"
  childExample: string; // "Like a..."
}

export const PRESENTATION_STEPS: PresentationStep[] = [
  // Row 1: Primitives
  {
    element: 'Pr',
    title: 'Prompt',
    description: 'We start with the atom of AI. The instructions you give to the model.',
    whyHere: 'It\'s in the "Reactive" family because it triggers an action, and the "Primitives" row because it\'s a basic building block.',
    childExample: 'Like asking your friend a question.',
  },
  {
    element: 'Em',
    title: 'Embeddings',
    description: 'Next, we have Embeddings. Numerical representations of meaning used for search.',
    whyHere: 'In "Retrieval" because it helps find things, and "Primitives" because it\'s fundamental math.',
    childExample: 'Like translating words into secret numbers so computers can understand what they mean.',
  },
  {
    element: 'Lg',
    title: 'Large Language Model',
    description: 'And the LLM itself. The stable, noble gas that powers the reaction.',
    whyHere: '"Models" family because... well, it\'s a model! "Primitives" because it\'s the core engine.',
    childExample: 'Like a super-smart parrot that read every book in the library.',
  },
  
  // Row 2: Compositions
  {
    element: 'Fc',
    title: 'Function Calling',
    description: 'Now we compose. Function calling lets the LLM take action in the real world.',
    whyHere: '"Reactive" because it DOES things. "Compositions" because it combines an LLM with external tools.',
    childExample: 'Like giving the parrot a phone to order pizza.',
  },
  {
    element: 'Vx',
    title: 'Vector Database',
    description: 'We store our embeddings here to give the AI long-term memory.',
    whyHere: '"Retrieval" for storage/search. "Compositions" because it\'s a system built on top of raw embeddings.',
    childExample: 'Like a giant filing cabinet for those secret numbers.',
  },
  {
    element: 'Rg',
    title: 'RAG',
    description: 'Retrieval Augmented Generation. Combining memory with the model.',
    whyHere: '"Orchestration" because it ties search and generation together. "Compositions" because it combines multiple primitives.',
    childExample: 'Like looking up the answer in a textbook before answering a test question.',
  },
  {
    element: 'Gr',
    title: 'Guardrails',
    description: 'Safety first. Filters to ensure the output isn\'t garbage or harmful.',
    whyHere: '"Validation" because it checks quality. "Compositions" because it wraps around the model.',
    childExample: 'Like a referee blowing the whistle if someone breaks the rules.',
  },
  {
    element: 'Mm',
    title: 'Multimodal',
    description: 'Models that can see and hear, not just read.',
    whyHere: '"Models" family. "Compositions" because it combines vision and text capabilities.',
    childExample: 'Like giving the computer eyes and ears, not just a keyboard.',
  },

  // Row 3: Deployment
  {
    element: 'Ag',
    title: 'Agents',
    description: 'Deployment. Agents use loops to think, act, and observe autonomously.',
    whyHere: '"Reactive" because they act on their own. "Deployment" because this is how we solve real complex tasks.',
    childExample: 'Like a robot butler that figures out how to clean your room without being told every step.',
  },
  {
    element: 'Ft',
    title: 'Fine-tuning',
    description: 'Baking knowledge directly into the model\'s weights.',
    whyHere: '"Retrieval" (sort of) because it\'s recalling baked-in knowledge. "Deployment" because it\'s optimizing for a specific use case.',
    childExample: 'Like sending the smart parrot to medical school so it becomes a doctor parrot.',
  },
  {
    element: 'Fw',
    title: 'Frameworks',
    description: 'The plumbing that ties all these elements together (like LangChain).',
    whyHere: '"Orchestration" is its main job. "Deployment" because you use these to build apps.',
    childExample: 'Like the LEGO manual that shows you how to connect all the bricks.',
  },
  {
    element: 'Rt',
    title: 'Red Teaming',
    description: 'Testing the system to break it before the bad guys do.',
    whyHere: '"Validation" of the highest order. "Deployment" because you do this before going live.',
    childExample: 'Like hiring a friendly burglar to try and break into your house to test the locks.',
  },
  {
    element: 'Sm',
    title: 'Small Models',
    description: 'Efficient, specialized models that can run on your phone.',
    whyHere: '"Models" family. "Deployment" because they are optimized for cost and speed in production.',
    childExample: 'Like a pocket dictionary instead of the whole library.',
  },

  // Row 4: Emerging
  {
    element: 'Ma',
    title: 'Multi-Agent',
    description: 'Emerging tech. Swarms of agents collaborating to solve complex tasks.',
    whyHere: '"Reactive" squad! "Emerging" because it\'s the cutting edge of what\'s possible.',
    childExample: 'Like a team of superheroes working together, where each one has a special power.',
  },
  {
    element: 'Sy',
    title: 'Synthetic Data',
    description: 'Using AI to generate data to train better AIs.',
    whyHere: '"Retrieval" (data source). "Emerging" because it\'s solving the data shortage problem.',
    childExample: 'Like using a computer game to teach a self-driving car how to drive safely.',
  },
  {
    element: 'In',
    title: 'Interpretability',
    description: 'Peeking inside the black box to understand *why* it works.',
    whyHere: '"Validation" - trusting the model. "Emerging" because we are just starting to understand it.',
    childExample: 'Like taking apart a clock to see exactly which gear makes the hands move.',
  },
  {
    element: 'Th',
    title: 'Thinking Models',
    description: 'Models that reason for seconds or minutes before answering.',
    whyHere: '"Models" that think. "Emerging" because this is the new frontier (System 2 thinking).',
    childExample: 'Like stopping to think and do the math on scratch paper before shouting out the answer.',
  },
];
