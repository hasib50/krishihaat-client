const items = [["🥭", "Himsagar Mango"], ["🌾", "Chinigura Rice"], ["🐟", "Padma Hilsa"], ["🍯", "Khalisha Honey"], ["🌶️", "Bogura Chili"], ["🥔", "Diamond Potato"], ["🍈", "Bombai Lychee"], ["🥬", "Winter Vegetables"]];

// A slow scrolling strip of crops (decoration only)
export default function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-base-300 bg-white py-4">
      <div className="marquee flex w-max gap-12">
        {[...items, ...items].map(([icon, name], i) => <span key={i} className="flex items-center gap-2 whitespace-nowrap font-display text-xl"><span>{icon}</span>{name}</span>)}
      </div>
    </div>
  );
}
