import { useEffect, useRef, useState } from 'react';

interface NumberFlowProps {
  value: number;
  duration?: number;
  format?: (value: number) => string;
  className?: string;
}

export default function NumberFlow({
  value,
  duration = 600,
  format = (v) => v.toFixed(2),
  className = '',
}: NumberFlowProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValue = useRef(value);
  const startTime = useRef<number | null>(null);
  const animationFrame = useRef<number | null>(null);

  useEffect(() => {
    const startValue = prevValue.current;
    const endValue = value;
    const change = endValue - startValue;

    if (change === 0) return;

    startTime.current = null;

    const animate = (timestamp: number) => {
      if (startTime.current === null) {
        startTime.current = timestamp;
      }

      const progress = Math.min((timestamp - startTime.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + change * eased;

      setDisplayValue(current);

      if (progress < 1) {
        animationFrame.current = requestAnimationFrame(animate);
      } else {
        prevValue.current = endValue;
        setDisplayValue(endValue);
      }
    };

    animationFrame.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrame.current !== null) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [value, duration]);

  return <span className={className}>{format(displayValue)}</span>;
}
