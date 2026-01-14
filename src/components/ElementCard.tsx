import React from 'react';
import { Element, FAMILIES } from '@/data/periodicTable';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ElementCardProps {
  element: Element;
  onClick: (element: Element) => void;
  isSelected?: boolean;
  isDimmed?: boolean;
  isHighlighted?: boolean;
}

export const ElementCard: React.FC<ElementCardProps> = ({
  element,
  onClick,
  isSelected,
  isDimmed,
  isHighlighted,
}) => {
  const family = FAMILIES.find((f) => f.name === element.family);
  const colorClass = family?.color || 'bg-gray-100 text-gray-900 border-gray-300';

  return (
    <motion.button
      whileHover={{ scale: 1.05, zIndex: 10 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(element)}
      id={`element-${element.symbol}`}
      className={cn(
        'relative flex flex-col justify-between p-2 rounded-lg border-2 h-24 w-full transition-all duration-300',
        colorClass,
        isSelected && 'ring-4 ring-offset-2 ring-blue-500 scale-105 z-20 shadow-lg',
        isDimmed && 'opacity-30 grayscale',
        isHighlighted && 'ring-4 ring-offset-2 ring-yellow-400 scale-105 z-20 shadow-xl animate-pulse'
      )}
    >
      <div className="flex justify-between w-full">
        <span className="text-xs font-bold opacity-70">{element.row}</span>
        <span className="text-[10px] font-semibold opacity-60 truncate max-w-[60px]">
          {element.timestamp}
        </span>
      </div>
      <div className="self-center text-2xl font-extrabold tracking-tight">
        {element.symbol}
      </div>
      <div className="w-full text-center">
        <span className="text-[10px] leading-tight font-medium block truncate">
          {element.name}
        </span>
      </div>
    </motion.button>
  );
};
