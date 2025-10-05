'use client';

import { useState, useEffect, useRef } from 'react';

interface Stat {
  end: number;
  label: string;
  suffix?: string;
  prefix?: string;
}

interface StatsCounterProps {
  stats: Stat[];
}

export default function StatsCounter({ stats }: StatsCounterProps) {
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          stats.forEach((stat, index) => {
            const duration = 2000; // 2 seconds
            const steps = 60;
            const increment = stat.end / steps;
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.end) {
                current = stat.end;
                clearInterval(timer);
              }
              setCounts((prev) => {
                const newCounts = [...prev];
                newCounts[index] = Math.floor(current);
                return newCounts;
              });
            }, duration / steps);
          });
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [stats, hasAnimated]);

  return (
    <div ref={sectionRef} className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="text-center transform hover:scale-110 transition-transform duration-300"
        >
          <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
            {stat.prefix || ''}
            {counts[index].toLocaleString()}
            {stat.suffix || ''}
          </div>
          <div className="text-amber-200 font-medium">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
