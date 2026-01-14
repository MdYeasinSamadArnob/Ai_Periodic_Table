'use client';

import React, { useState } from 'react';
import { PeriodicTable } from '@/components/PeriodicTable';
import { ElementDetail } from '@/components/ElementDetail';
import { ReactionLab, REACTIONS, Reaction } from '@/components/ReactionLab';
import { Glossary } from '@/components/Glossary';
import { Element, ELEMENTS } from '@/data/periodicTable';
import { PRESENTATION_STEPS } from '@/data/presentation';
import { Play, Presentation, ChevronRight, ChevronLeft, X } from 'lucide-react';
import { useEffect } from 'react';

export default function Home() {
  const [selectedElement, setSelectedElement] = useState<Element | null>(null);
  const [activeReaction, setActiveReaction] = useState<Reaction | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  
  // Presentation Mode State
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1); // -1 means start/empty

  const handleElementClick = (element: Element) => {
    setSelectedElement(element);
  };

  const handleReactionSelect = (reaction: Reaction | null) => {
    setActiveReaction(reaction);
  };

  const startPresentation = () => {
    setIsPresentationMode(true);
    setCurrentStepIndex(0);
    setActiveReaction(null);
    // setHighlightedElements is no longer needed as we calculate highlightedElements during render
    window.scrollTo({ top: document.body.scrollHeight / 2, behavior: 'smooth' });
  };

  const nextStep = () => {
    if (currentStepIndex < PRESENTATION_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const exitPresentation = () => {
    setIsPresentationMode(false);
    setCurrentStepIndex(-1);
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isPresentationMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault(); // Prevent scrolling
        nextStep();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevStep();
      } else if (e.key === 'Escape') {
        exitPresentation();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPresentationMode, currentStepIndex]);

  // Determine visible elements based on presentation state
  let visibleElements: string[] | undefined = undefined;
  let highlightedElements: string[] = [];

  if (isPresentationMode && currentStepIndex >= 0) {
    // Show all elements up to the current step
    visibleElements = PRESENTATION_STEPS.slice(0, currentStepIndex + 1).map(s => s.element);
    // Highlight the current step's element
    highlightedElements = [PRESENTATION_STEPS[currentStepIndex].element];
  } else if (activeReaction) {
    highlightedElements = activeReaction.steps.map(s => s.element);
  }

  // Current step details
  const currentStep = isPresentationMode && currentStepIndex >= 0 ? PRESENTATION_STEPS[currentStepIndex] : null;
  const currentElement = currentStep ? ELEMENTS.find(e => e.symbol === currentStep.element) : null;

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100 font-sans selection:bg-blue-100 selection:text-blue-900 relative">
      
      {/* Presentation Overlay */}
      {isPresentationMode && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl">
          <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-2xl shadow-2xl p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between">
               <div>
                 <div className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">
                   Step {currentStepIndex + 1} of {PRESENTATION_STEPS.length}
                 </div>
                 <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                   {currentStep?.title}
                 </h3>
               </div>
               <button onClick={exitPresentation} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-500">
                 <X className="w-5 h-5" />
               </button>
            </div>
            
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {currentStep?.description}
            </p>

            {currentStep?.whyHere && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
                  <div className="text-xs font-bold text-yellow-800 dark:text-yellow-400 uppercase tracking-wide mb-1">
                    Why is it here?
                  </div>
                  <p className="text-sm text-gray-800 dark:text-gray-200 italic">
                    {currentStep.whyHere}
                  </p>
                </div>
                
                {currentStep.childExample && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                    <div className="text-xs font-bold text-blue-800 dark:text-blue-400 uppercase tracking-wide mb-1">
                      Think of it like...
                    </div>
                    <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">
                      "{currentStep.childExample}"
                    </p>
                  </div>
                )}

                {currentElement?.realWorldExample && (
                  <div className="md:col-span-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
                    <div className="text-xs font-bold text-green-800 dark:text-green-400 uppercase tracking-wide mb-1">
                      Real World Example
                    </div>
                    <p className="text-sm text-gray-800 dark:text-gray-200">
                      {currentElement.realWorldExample}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-2 mt-2 border-t border-gray-100 dark:border-gray-800">
               <div className="text-xs text-gray-400 flex items-center gap-2">
                 <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700">Space</span>
                 to advance
               </div>
               <div className="flex gap-2">
                 <button 
                   onClick={prevStep} 
                   disabled={currentStepIndex === 0}
                   className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed"
                 >
                   <ChevronLeft className="w-6 h-6" />
                 </button>
                 <button 
                   onClick={nextStep}
                   disabled={currentStepIndex === PRESENTATION_STEPS.length - 1}
                   className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-blue-500/30"
                 >
                   <ChevronRight className="w-6 h-6" />
                 </button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="w-full bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              The Era AI Periodic Table
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              A structured framework to organize the chaotic world of AI. 
              From primitives to agents, decode any AI architecture by seeing how elements react.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setIsVideoOpen(!isVideoOpen)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold transition-all shadow-lg hover:shadow-red-500/30"
              >
                <Play className="w-5 h-5 fill-current" />
                {isVideoOpen ? 'Hide Video' : 'Watch the Explanation'}
              </button>

              <button 
                onClick={startPresentation}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-zinc-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:border-blue-500 font-semibold transition-all shadow-md hover:shadow-lg"
              >
                <Presentation className="w-5 h-5" />
                Start Presentation Mode
              </button>
            </div>
          </div>
          
          {/* Video Container (Collapsible or Conditional) */}
          {isVideoOpen && (
             <div className="w-full md:w-1/2 aspect-video rounded-xl overflow-hidden shadow-2xl ring-4 ring-gray-100 dark:ring-gray-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <iframe 
                  width="100%" 
                  height="100%" 
                  src="https://www.youtube.com/embed/ESBMgZHzfG0?autoplay=1" 
                  title="The Era AI Periodic Table" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                ></iframe>
             </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        
        {/* Reaction Lab */}
        <section className="space-y-6 text-center">
           <div className="inline-block px-4 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm font-bold uppercase tracking-wider">
             Reaction Lab
           </div>
           <h2 className="text-3xl font-bold">See How Elements Combine</h2>
           <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
             Select a common AI architecture to see which elements are involved in the "reaction".
           </p>
           <ReactionLab onReactionSelect={handleReactionSelect} activeReactionId={activeReaction?.id} />
        </section>

        {/* The Table */}
        <section className="relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 shadow-xl border border-gray-100 dark:border-gray-800 p-8">
           <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-400 via-blue-500 to-purple-600"></div>
           <PeriodicTable 
             onElementClick={handleElementClick} 
             selectedElement={selectedElement}
             highlightedElements={highlightedElements}
             activeReaction={activeReaction}
             onOpenGlossary={() => setIsGlossaryOpen(true)}
             visibleElements={visibleElements}
           />
           <div className="mt-8 text-center text-sm text-gray-400">
             * Click on any element to view details.
           </div>
        </section>

      </div>

      {/* Footer */}
      <footer className="py-12 text-center text-gray-400 text-sm">
        <p>Inspired by IBM Technology's "The Era AI Periodic Table". Built for educational purposes.</p>
      </footer>

      {/* Detail Modal/Sidebar */}
      <ElementDetail 
        element={selectedElement} 
        onClose={() => setSelectedElement(null)} 
      />

      {/* Glossary Modal */}
      <Glossary 
        isOpen={isGlossaryOpen} 
        onClose={() => setIsGlossaryOpen(false)} 
      />
    </main>
  );
}
