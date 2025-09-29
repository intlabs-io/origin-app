'use client';

import { CircleQuestionMarkIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils/cn';

interface TooltipProps {
  text: string;
}

export const Tooltip = ({ text }: TooltipProps) => {
  const DROPDOWN_BORDER_OFFSET = 5; // we need the svg to be on top of the dropdown ever so slightly so it looks like its not breaking that border
  const DROPDOWN_ARROW_OFFSET = 4; // we need the svg to be as close to the dropdown button as possible so it looks like they are connected
  const DROPDOWN_ARROW_LEFT_OFFSET = 20; // we want the svg to be a little to the left center of the dropdown button

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<SVGSVGElement | null>(null);

  const [styles, setStyles] = useState({ arrow: {}, text: {} });
  const [show, setShow] = useState(false);

  const getStyles = () => {
    const buttonRect = buttonRef.current?.getBoundingClientRect();
    const arrowRect = arrowRef.current?.getBoundingClientRect();
    const textRect = textRef.current?.getBoundingClientRect();

    if (!buttonRect || !arrowRect || !textRect) return { arrow: {}, text: {} };

    // Making sure the textTop isn't going to be too close to the top of the screen
    const textTop =
      buttonRect?.top -
      textRect?.height -
      arrowRect?.height +
      DROPDOWN_ARROW_OFFSET;

    if (textTop <= 20) {
      // BOTTOM
      return {
        arrow: {
          top: buttonRect?.top + buttonRect?.height - DROPDOWN_ARROW_OFFSET,
          left: buttonRect.right - DROPDOWN_ARROW_LEFT_OFFSET,
        },
        text: {
          top: buttonRect?.bottom + DROPDOWN_BORDER_OFFSET,
          left: buttonRect?.right / 2,
        },
      };
    } else {
      // TOP
      return {
        arrow: {
          transform: 'rotate(180deg)',
          top: buttonRect?.top - arrowRect?.height + DROPDOWN_ARROW_OFFSET,
          left: buttonRect.right - DROPDOWN_ARROW_LEFT_OFFSET,
        },
        text: {
          top: textTop,
          left: buttonRect?.right / 2,
        },
      };
    }
  };

  useEffect(() => {
    setStyles(getStyles());
  }, [show]);

  return (
    <div onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      <button ref={buttonRef}>
        <CircleQuestionMarkIcon className="w-5 h-5" />
      </button>
      {show && (
        <>
          <svg
            ref={arrowRef}
            style={styles.arrow}
            className="fixed z-30"
            viewBox="0 0 100 100"
            width="20"
            height="17.32"
          >
            <polygon points="50,10 90,80 10,80" fill="white" />
            <line
              x1="50"
              y1="10"
              x2="90"
              y2="80"
              stroke="gray"
              strokeWidth="1"
            />
            <line
              x1="50"
              y1="10"
              x2="10"
              y2="80"
              stroke="gray"
              strokeWidth="1"
            />
          </svg>
          <div
            ref={textRef}
            style={styles.text}
            className={cn(
              // Using fixed is allowing us to go based off of screen position rather than parent position
              'fixed',
              'z-20 mt-1 max-h-60 w-fit overflow-y-auto rounded-md bg-background p-2',
              'text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm',
            )}
          >
            {text}
          </div>
        </>
      )}
    </div>
  );
};
