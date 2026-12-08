'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ExpandableBioProps {
  children: React.ReactNode;
  collapsedHeight?: number;
  className?: string;
}

export default function ExpandableBio({
  children,
  collapsedHeight = 132,
  className = '',
}: ExpandableBioProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(true);

  useEffect(() => {
    const checkOverflow = () => {
      const el = contentRef.current;
      if (!el) return;
      setIsOverflowing(el.scrollHeight > collapsedHeight + 8);
    };

    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [collapsedHeight]);

  const showFade = !expanded && isOverflowing;

  return (
    <div>
      <div className="relative">
        <div
          ref={contentRef}
          style={!expanded ? { maxHeight: `${collapsedHeight}px` } : undefined}
          className={`overflow-hidden transition-all duration-300 ${className}`}
        >
          {children}
        </div>

        {showFade && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/85 to-transparent"
          />
        )}
      </div>

      {isOverflowing && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FBF5EC] hover:bg-[#F3ECE0] border border-[#E7DFD5] rounded-sm text-[11px] uppercase tracking-[0.14em] font-medium text-[#0B0B0C] hover:text-[#94753D] transition-colors"
          >
            <span>{expanded ? 'Show Less' : 'Read Full Biography'}</span>
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#A88B58]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#A88B58]" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
