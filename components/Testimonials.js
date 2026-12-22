import { Star } from "lucide-react";
import Reveal from "./Reveal";

const quotes = [
  ["I booked 20 kg of Himsagar in March and it arrived the week it was picked. The taste is nothing like the market.", "Nadia Islam", "Buyer, Dhaka"],
  ["We know our demand before we harvest. That changed how our group plans every season.", "Abdul Karim", "Barind Mango Growers, Rajshahi"],
  ["The batch page shows the farm, the date and what is left. I trust it more than a grocery shelf.", "Tanvir Ahmed", "Buyer, Chattogram"],
];

export default function Testimonials() {
  return (
    <section className="wrap py-20">
      <p className="mb-1 font-semibold text-primary">ক্রেতা ও কৃষকের কথা</p>
      <h2 className="heading mb-10">What buyers and farmers say</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {quotes.map(([text, name, role], i) => (
          <Reveal key={name} delay={i * 0.1} className="h-full">
            <figure className="flex h-full flex-col rounded-box border border-base-300 bg-white p-6">
              <div className="mb-4 flex gap-1 text-secondary" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, s) => <Star key={s} size={18} className="fill-current" />)}</div>
              <blockquote className="flex-1">“{text}”</blockquote>
              <figcaption className="mt-5"><p className="font-semibold">{name}</p><p className="text-sm opacity-70">{role}</p></figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
