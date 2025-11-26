import React from 'react';
import { Check, ChevronDown, Lock } from 'lucide-react';

interface AccordionStepProps {
  title: string;
  stepNumber: number;
  isOpen: boolean;
  isCompleted: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  summary?: string; // Short text to show when closed but completed (e.g. "John Doe, john@example.com")
}

export const AccordionStep: React.FC<AccordionStepProps> = ({
  title,
  stepNumber,
  isOpen,
  isCompleted,
  onToggle,
  children,
  summary
}) => {
  return (
    <div className={`border rounded-lg mb-4 overflow-hidden transition-all duration-300 ${isOpen ? 'border-brand-500 ring-1 ring-brand-500 bg-white shadow-sm' : 'border-gray-200 bg-white'}`}>
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between p-5 text-left focus:outline-none ${!isOpen && isCompleted ? 'hover:bg-gray-50' : ''}`}
      >
        <div className="flex items-center gap-4">
          <div className={`
            flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold transition-colors
            ${isCompleted ? 'bg-brand-500 text-white' : isOpen ? 'bg-black text-white' : 'bg-gray-200 text-gray-500'}
          `}>
            {isCompleted ? <Check size={16} /> : stepNumber}
          </div>
          <div>
            <h3 className={`font-semibold text-lg ${isOpen ? 'text-black' : 'text-gray-700'}`}>
              {title}
            </h3>
            {!isOpen && isCompleted && summary && (
              <p className="text-sm text-gray-500 mt-1">{summary}</p>
            )}
          </div>
        </div>
        
        <div className="text-gray-400">
           {isOpen ? <ChevronDown size={20} /> : isCompleted ? <span className="text-xs font-medium text-brand-500 uppercase">Edit</span> : <Lock size={16} />}
        </div>
      </button>

      {isOpen && (
        <div className="p-5 pt-0 animate-fadeIn">
          <div className="mt-2 pl-12 border-l-2 border-gray-100 ml-4">
             {children}
          </div>
        </div>
      )}
    </div>
  );
};