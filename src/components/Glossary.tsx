import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info } from 'lucide-react';
import { FAMILIES, PERIODS } from '@/data/periodicTable';

interface GlossaryProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Glossary: React.FC<GlossaryProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 m-auto max-w-4xl max-h-[80vh] bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-zinc-800/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full">
                  <Info className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Table Glossary</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Understanding the structure of the AI Periodic Table</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 overflow-y-auto grid md:grid-cols-2 gap-12">
              
              {/* Families (Vertical) */}
              <section>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-sm uppercase tracking-wide">Groups</span>
                  The Families (Vertical)
                </h3>
                <div className="space-y-4">
                  {FAMILIES.map((family) => (
                    <div key={family.id} className="group relative pl-4 border-l-4 border-transparent hover:border-purple-400 transition-all">
                      <div className={`absolute left-[-4px] top-0 bottom-0 w-1 rounded-full ${family.color.split(' ')[0]}`} />
                      <div className="flex items-baseline justify-between mb-1">
                        <h4 className="font-bold text-gray-900 dark:text-gray-100">{family.name}</h4>
                        <span className="text-xs font-mono text-gray-400">G{family.id}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        {family.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Periods (Horizontal) */}
              <section>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm uppercase tracking-wide">Periods</span>
                  The Rows (Horizontal)
                </h3>
                <div className="space-y-6">
                  {PERIODS.map((period) => (
                    <div key={period.id} className="bg-gray-50 dark:bg-zinc-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 text-xs font-bold text-gray-600 dark:text-gray-300">
                          {period.id}
                        </span>
                        <h4 className="font-bold text-gray-900 dark:text-gray-100">{period.name}</h4>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 pl-9">
                        {period.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
