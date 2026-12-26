import React, { useEffect, useRef, useState } from 'react';

interface FadeSectionProps {
  children: React.ReactNode;
  className?: string;
}

/** Reveals its content once, the first time it scrolls into view. */
export const FadeSection: React.FC<FadeSectionProps> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHidden(!entry.isIntersecting && entry.boundingClientRect.top > 0);
        if (entry.isIntersecting) observer.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-hidden={hidden} className={`reveal ${className}`}>
      {children}
    </div>
  );
};
