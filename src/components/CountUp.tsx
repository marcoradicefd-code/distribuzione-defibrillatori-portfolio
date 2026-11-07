"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  separator?: string;
  className?: string;
}

export default function CountUp({
  end,
  duration = 1500,
  suffix = "",
  prefix = "",
  separator = "",
  className,
}: CountUpProps) {
  // Valore finale già nell'HTML: Google e chi non vede l'animazione leggono il numero vero.
  const [value, setValue] = useState(end);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Se il numero è già sullo schermo al caricamento non lo animiamo;
    // altrimenti riparte da 0 e conta quando entra in vista.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;
    const reset = requestAnimationFrame(() => {
      if (!started.current) setValue(0);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const startTime = performance.now();
            const tick = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.round(end * eased));
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);

    const fallback = window.setTimeout(() => {
      if (!started.current) {
        started.current = true;
        setValue(end);
        observer.disconnect();
      }
    }, 2000);

    return () => {
      cancelAnimationFrame(reset);
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [end, duration]);

  const formatted = separator
    ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator)
    : value.toString();

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
