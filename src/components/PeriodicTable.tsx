import React, { useRef } from 'react';
import { Element, ELEMENTS, FAMILIES, PERIODS } from '@/data/periodicTable';
import { ElementCard } from './ElementCard';
import { ReactionArrows } from './ReactionArrows';
import { cn } from '@/lib/utils';
import { Reaction } from '@/components/ReactionLab';

interface PeriodicTableProps {
  onElementClick: (element: Element) => void;
  selectedElement?: Element | null;
  highlightedElements?: string[]; // Symbols
  activeReaction?: Reaction | null;
  onOpenGlossary: () => void;
  visibleElements?: string[]; // If provided, only these elements will be shown
}

export const PeriodicTable: React.FC<PeriodicTableProps> = ({
  onElementClick,
  selectedElement,
  highlightedElements = [],
  activeReaction,
  onOpenGlossary,
  visibleElements,
}) => {
  const rows = [1, 2, 3, 4];
  const cols = [1, 2, 3, 4, 5];
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full overflow-x-auto p-4 relative">
      <div ref={containerRef} className="min-w-[800px] grid grid-cols-[100px_repeat(5,_1fr)] gap-4 relative">
        <ReactionArrows steps={activeReaction?.steps || []} containerRef={containerRef} />

        {/* Header Row */}
        <div className="flex items-end justify-end pb-2 pr-2">
           <button 
             onClick={onOpenGlossary}
             className="text-gray-400 font-bold hover:text-blue-500 hover:underline decoration-dashed underline-offset-4 transition-colors flex items-center gap-1 group"
           >
             Families <span className="group-hover:translate-x-1 transition-transform">→</span>
           </button>
        </div>
        {cols.map((col) => {
          const family = FAMILIES.find((f) => f.id === col);
          return (
            <div key={`header-${col}`} className="flex flex-col items-center justify-end pb-2">
              <span className="text-sm font-bold text-gray-700 dark:text-gray-300">G{col}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 text-center">{family?.name}</span>
            </div>
          );
        })}

        {/* Rows */}
        {rows.map((row) => {
          const period = PERIODS.find((p) => p.id === row);
          return (
            <React.Fragment key={`row-${row}`}>
              {/* Row Header */}
              <div className="flex flex-col justify-center pr-2 border-r border-gray-200 dark:border-gray-700">
                 <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Row {row}</span>
                 <span className="text-xs text-gray-500 dark:text-gray-400">{period?.name}</span>
              </div>

              {/* Elements */}
              {cols.map((col) => {
                const element = ELEMENTS.find((e) => e.row === row && e.col === col);
                const isDimmed = highlightedElements.length > 0 && element && !highlightedElements.includes(element.symbol);
                const isHighlighted = element && highlightedElements.includes(element.symbol);
                const isVisible = !visibleElements || (element && visibleElements.includes(element.symbol));

                return (
                  <div key={`cell-${row}-${col}`} className="relative h-28">
                    {element && isVisible ? (
                      <ElementCard
                        element={element}
                        onClick={onElementClick}
                        isSelected={selectedElement?.symbol === element.symbol}
                        isDimmed={!!isDimmed}
                        isHighlighted={!!isHighlighted}
                      />
                    ) : (
                      <div className="w-full h-full rounded-lg border border-dashed border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 flex items-center justify-center transition-all duration-500">
                        {/* Only show 'Empty' text if it's truly an empty cell, not just hidden */}
                        {!element && <span className="text-gray-300 dark:text-gray-700 text-xs">Empty</span>}
                      </div>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
