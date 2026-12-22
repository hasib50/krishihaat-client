// Small picture for tables, with a leaf or initial when there is no image
export default function Thumb({ src, name = "", round }) {
  const shape = `h-12 w-12 shrink-0 ${round ? "rounded-full" : "rounded-xl"}`;
  return src
    ? <img src={src} alt={name} className={`${shape} object-cover`} />
    : <span className={`${shape} grid place-items-center bg-base-200 font-bold text-primary`}>{round ? name[0] : "🌱"}</span>;
}
