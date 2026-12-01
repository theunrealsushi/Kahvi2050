import { useEffect, useState } from "react";

const MIN_RATE = 12.5;
const MAX_RATE = 17.3;
const UPDATE_INTERVAL = 30_000;

function nextRate(current: number) {
  let change = Math.random() * 0.8 - 0.4;
  if (Math.abs(change) < 0.05) change = change < 0 ? -0.05 : 0.05;
  return Math.min(MAX_RATE, Math.max(MIN_RATE, current + change));
}

export default function useDynamicRate() {
  const [rate, setRate] = useState(14.9);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRate((current) => nextRate(current));
    }, UPDATE_INTERVAL);

    return () => window.clearInterval(timer);
  }, []);

  return rate;
}
