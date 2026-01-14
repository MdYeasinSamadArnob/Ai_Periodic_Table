import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ReactionStep } from './ReactionLab';

interface ReactionArrowsProps {
  steps: ReactionStep[];
  containerRef: React.RefObject<HTMLDivElement | null>;
}

// Helper to smooth the path
const getPathFromPoints = (points: { x: number; y: number }[]) => {
  if (points.length < 2) return '';
  
  let d = `M ${points[0].x} ${points[0].y}`;
  
  for (let i = 1; i < points.length; i++) {
     const p1 = points[i];
     d += ` L ${p1.x} ${p1.y}`;
  }
  return d;
};

export const ReactionArrows: React.FC<ReactionArrowsProps> = ({ steps, containerRef }) => {
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const updateCoords = () => {
      if (!containerRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const newPoints: { x: number; y: number }[] = [];

      steps.forEach((step) => {
        const el = document.getElementById(`element-${step.element}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          newPoints.push({
            x: rect.left + rect.width / 2 - containerRect.left,
            y: rect.top + rect.height / 2 - containerRect.top,
          });
        }
      });
      setPoints(newPoints);
    };

    updateCoords();
    window.addEventListener('resize', updateCoords);
    const timeout = setTimeout(updateCoords, 100);

    return () => {
      window.removeEventListener('resize', updateCoords);
      clearTimeout(timeout);
    };
  }, [steps, containerRef]);

  if (points.length < 2 || points.length !== steps.length) return null;

  const pathData = getPathFromPoints(points);
  const ORANGE = "#F97316"; // tailwind orange-500

  return (
    <div className="absolute inset-0 pointer-events-none z-30 overflow-visible">
      <svg className="w-full h-full overflow-visible">
        <defs>
          <filter id="glow-orange" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

           <marker id="arrowhead-orange" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
               <polygon points="0 0, 8 3, 0 6" fill={ORANGE} />
           </marker>
        </defs>

        {/* The Base Path (dimmed) */}
        <motion.path
          d={pathData}
          stroke={ORANGE}
          strokeWidth="4"
          fill="none"
          strokeOpacity="0.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* The Animated Flowing Path */}
        <motion.path
          d={pathData}
          stroke={ORANGE}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow-orange)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />

        {/* Moving Particle/Comet */}
        <motion.circle
            r="6"
            fill="white"
            filter="url(#glow-orange)"
        >
            <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path={pathData}
                keyPoints="0;1"
                keyTimes="0;1"
            />
        </motion.circle>

        {/* Labels at each step using foreignObject for better HTML rendering */}
        {points.map((point, index) => {
            const step = steps[index];
            const isStart = index === 0;
            const isEnd = index === points.length - 1;
            const isTop = index % 2 === 0; 
            
            // Adjust offsets for positioning
            const xOffset = -100; // Center the 200px wide box
            const yOffset = isTop ? -85 : 45;

            return (
                <g key={`label-${index}`} transform={`translate(${point.x}, ${point.y})`}>
                   {/* Circle Marker on the path */}
                   <motion.circle
                      r="6"
                      fill={ORANGE}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.5 }}
                      className="drop-shadow-md"
                   />
                   
                   {/* HTML Label Container */}
                   <foreignObject x={xOffset} y={yOffset} width="200" height="100" className="overflow-visible">
                     <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.5 + 0.5 }}
                        className="flex flex-col items-center justify-center h-full pointer-events-auto"
                     >
                        {/* Badge for Start/End */}
                        {isStart && (
                          <div className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 shadow-sm uppercase tracking-wider">
                            Start
                          </div>
                        )}
                        {isEnd && (
                          <div className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-1 shadow-sm uppercase tracking-wider">
                            End
                          </div>
                        )}

                        {/* Main Label Box */}
                        <div className={`bg-white border-2 border-orange-500 rounded-xl px-3 py-2 shadow-lg text-center min-w-[120px] max-w-full ${isStart ? 'ring-2 ring-green-400 ring-offset-1' : ''} ${isEnd ? 'ring-2 ring-red-400 ring-offset-1' : ''}`}>
                          <p className="text-xs font-bold text-gray-800 leading-tight">
                            {step.label}
                          </p>
                        </div>
                     </motion.div>
                   </foreignObject>
                </g>
            );
        })}

      </svg>
    </div>
  );
};
