import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Plane, MessageSquareText } from 'lucide-react';

export type ReactionStep = {
  element: string; // Symbol
  label: string; // What happens here?
};

export type Reaction = {
  id: string;
  name: string;
  description: string;
  steps: ReactionStep[];
  icon: React.ReactNode;
};

export const REACTIONS: Reaction[] = [
  {
    id: 'rag',
    name: 'Production RAG Chatbot',
    description: 'Embed docs, store in Vector DB, retrieve with RAG, prompt LLM, and guardrail it.',
    steps: [
      { element: 'Em', label: '1. Text converted to Vectors' },
      { element: 'Vx', label: '2. Stored for search' },
      { element: 'Rg', label: '3. Retrieved relevant chunks' },
      { element: 'Pr', label: '4. Augmented Prompt created' },
      { element: 'Lg', label: '5. Answer generated' },
      { element: 'Gr', label: '6. Output checked for safety' },
    ],
    icon: <MessageSquareText className="w-5 h-5" />,
  },
  {
    id: 'agent',
    name: 'Agentic Flight Booking',
    description: 'Agent takes a goal, uses Function Calling to search flights, deployed via Framework.',
    steps: [
      { element: 'Ag', label: '1. Agent receives Goal' },
      { element: 'Fc', label: '2. Calls Flight API' },
      { element: 'Fw', label: '3. Executed via Framework' },
      { element: 'Ag', label: '4. Loop continues...' },
    ],
    icon: <Plane className="w-5 h-5" />,
  },
  {
    id: 'code-gen',
    name: 'AI Code Assistant',
    description: 'Prompt with code context, LLM generates code, deployed in Framework.',
    steps: [
      { element: 'Pr', label: '1. User asks for code' },
      { element: 'Lg', label: '2. Model writes code' },
      { element: 'Fw', label: '3. IDE Extension applies it' },
    ],
    icon: <FlaskConical className="w-5 h-5" />,
  }
];

interface ReactionLabProps {
  onReactionSelect: (reaction: Reaction | null) => void;
  activeReactionId?: string | null;
}

export const ReactionLab: React.FC<ReactionLabProps> = ({ onReactionSelect, activeReactionId }) => {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {REACTIONS.map((reaction) => (
        <motion.button
          key={reaction.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onReactionSelect(reaction)}
          className={`flex items-center gap-3 px-6 py-4 rounded-xl border-2 transition-all ${
            activeReactionId === reaction.id
              ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 shadow-md'
              : 'border-gray-200 dark:border-gray-700 hover:border-orange-300 bg-white dark:bg-gray-800'
          }`}
        >
          <div className={`p-2 rounded-full ${activeReactionId === reaction.id ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'}`}>
             {reaction.icon}
          </div>
          <div className="text-left">
            <div className="font-bold text-gray-900 dark:text-white">{reaction.name}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 max-w-[200px] truncate">
              {reaction.description}
            </div>
          </div>
        </motion.button>
      ))}
       <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onReactionSelect(null)}
          className={`flex items-center gap-3 px-6 py-4 rounded-xl border-2 border-dashed border-gray-300 text-gray-500 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 ${
            !activeReactionId ? 'hidden' : ''
          }`}
        >
          <FlaskConical className="w-5 h-5" />
          <span className="font-medium">Reset Lab</span>
        </motion.button>
    </div>
  );
};
