'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

interface AnimatedTextProps {
  text: string;
  className?: string;
  type?: 'chars' | 'words' | 'lines';
  delay?: number;
  stagger?: number;
  style?: React.CSSProperties;
}

export default function AnimatedText({ 
  text, 
  className = '', 
  type = 'chars',
  delay = 0,
  stagger = 0.03,
  style = {}
}: AnimatedTextProps) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const split = new SplitText(textRef.current, {
      type: type,
      charsClass: 'animated-char',
      wordsClass: 'animated-word',
      linesClass: 'animated-line',
    });

    const elements = type === 'chars' ? split.chars : 
                    type === 'words' ? split.words : 
                    split.lines;

    gsap.fromTo(elements, 
      {
        opacity: 0,
        y: 50,
        rotationX: -45,
        transformPerspective: 500,
      },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 0.8,
        stagger: stagger,
        delay: delay,
        ease: 'power3.out',
        transformPerspective: 500,
      }
    );

    return () => {
      split.revert();
    };
  }, [text, type, delay, stagger]);

  return (
    <div 
      ref={textRef} 
      className={className}
      style={{
        color: '#ffffff',
        fontSize: '14px', // ← Small 14px
        fontWeight: 200,
        lineHeight: 1.3,
        ...style
      }}
    >
      {text}
    </div>
  );
}