import React from 'react';
import { Element, FAMILIES, PERIODS } from '@/data/periodicTable';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ElementDetailProps {
  element: Element | null;
  onClose: () => void;
}

export const ElementDetail: React.FC<ElementDetailProps> = ({ element, onClose }) => {
  if (!element) return null;

  const family = FAMILIES.find(f => f.name === element.family);
  const period = PERIODS.find(p => p.name === element.period);

  return (
    <AnimatePresence>
      {element && (
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 300 }}
          className="fixed right-0 top-0 h-full w-full sm:w-[400px] bg-white dark:bg-zinc-900 shadow-2xl z-50 p-6 overflow-y-auto border-l border-gray-200 dark:border-gray-800"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>

          <div className="mt-8 space-y-6">
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ${family?.color.replace('hover:', '')}`}>
              {family?.name} Group
            </div>

            <div className="flex items-center justify-between">
              <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">{element.name}</h1>
              <div className="text-5xl font-black text-gray-200 dark:text-gray-800">{element.symbol}</div>
            </div>

            <div className="prose dark:prose-invert">
              <p className="text-xl text-gray-600 dark:text-gray-300 font-medium">
                {element.description}
              </p>
              
              <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <h3 className="text-sm font-bold text-yellow-800 dark:text-yellow-400 uppercase tracking-wide mb-1">
                  Real-World Example
                </h3>
                <p className="text-base text-gray-800 dark:text-gray-200 italic">
                  "{element.realWorldExample}"
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-sm text-gray-500 dark:text-gray-400">Period</div>
                <div className="font-semibold text-gray-900 dark:text-white">{element.period}</div>
                <div className="text-xs text-gray-400 mt-1">{period?.description}</div>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="text-sm text-gray-500 dark:text-gray-400">Family</div>
                <div className="font-semibold text-gray-900 dark:text-white">{element.family}</div>
                 <div className="text-xs text-gray-400 mt-1">{family?.description}</div>
              </div>
            </div>

            {element.timestamp && (
               <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded-md text-sm font-medium flex items-center">
                  <span>🎥 Mentioned at {element.timestamp} in the video</span>
               </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
