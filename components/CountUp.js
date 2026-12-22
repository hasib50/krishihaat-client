"use client";
import { useEffect, useState } from "react";
import { animate } from "motion/react";

export default function CountUp({ to }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const controls = animate(0, to, { duration: 1, onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [to]);
  return value.toLocaleString("en-US");
}
