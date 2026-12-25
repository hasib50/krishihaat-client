"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  ["I booked 20 kg of Himsagar in March and it arrived the week it was picked. The taste is nothing like the market.", "Nadia Islam", "Buyer, Dhaka"],
  ["We know our demand before we harvest. That changed how our group plans every season.", "Abdul Karim", "Barind Mango Growers, Rajshahi"],
  ["The batch page shows the farm, the date and what is left. I trust it more than a grocery shelf.", "Tanvir Ahmed", "Buyer, Chattogram"],
];

function Card({ quote, name, role, index }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const still = useReducedMotion();
  const [count, setCount] = useState(0);
  const full = `“${quote}”`;

  // types the quote once, the first time the card is on screen
  useEffect(() => {
    if (!seen) return;
    if (still) return setCount(full.length);
    const timer = setInterval(() => setCount((c) => {
      if (c >= full.length) clearInterval(timer);
      return Math.min(c + 1, full.length);
    }), 25);
    return () => clearInterval(timer);
  }, [seen, still, full]);

  return (
    <div ref={ref} className="relative h-full">
      <motion.div aria-hidden="true" className="absolute -inset-1 rounded-box bg-secondary blur-xl"
        animate={still ? { opacity: 0.25 } : { opacity: [0.18, 0.42, 0.18] }} transition={{ duration: 4, repeat: still ? 0 : Infinity, delay: index * 0.6 }} />
      <figure className="relative flex h-full flex-col rounded-box border border-secondary/50 bg-white p-6 transition duration-300 hover:-translate-y-1">
        <div className="flex gap-1 text-secondary" role="img" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span key={i} initial={{ scale: 0, rotate: -180 }} animate={seen ? { scale: 1, rotate: 0 } : {}}
              transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.2 + i * 0.18 }}>
              <Star size={20} fill="currentColor" />
            </motion.span>
          ))}
        </div>
        <blockquote className="relative mt-4">
          <span className="sr-only">{full}</span>
          <p aria-hidden="true" className="invisible">{full}</p>
          <p aria-hidden="true" className="absolute inset-0">{full.slice(0, count)}</p>
        </blockquote>
        <figcaption className="mt-auto pt-5">
          <p className="font-semibold">{name}</p>
          <p className="text-sm opacity-60">{role}</p>
        </figcaption>
      </figure>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="wrap py-20">
      <p className="mb-1 font-semibold text-primary">ক্রেতা ও কৃষকের কথা</p>
      <h2 className="heading mb-10">What buyers and farmers say</h2>
      <div className="grid gap-7 md:grid-cols-3">
        {reviews.map(([quote, name, role], i) => <Card key={name} quote={quote} name={name} role={role} index={i} />)}
      </div>
    </section>
  );
}
