// Picture used when a batch or crop has no uploaded image: the crop photo, else a category drawing
const photos = new Set(["amrapali-mango", "bogura-red-chili", "bombai-lychee", "chinigura-rice", "diamond-potato", "dried-turmeric", "himsagar-mango", "honeyqueen-pineapple", "katarivog-rice", "khejur-gur", "langra-mango", "padma-hilsa", "pure-cow-ghee", "rui-fish", "sundarbans-khalisha-honey", "winter-vegetable-box"]);
const files = { Fruit: "fruit", Vegetable: "vegetable", "Rice & Grain": "rice", Fish: "fish", "Honey & Dairy": "honey", Spice: "spice" };

export const art = (category, name = "") => {
  // the home page uses the shorter name for this honey
  const full = name === "Khalisha Honey" ? "Sundarbans Khalisha Honey" : name;
  const slug = full.toLowerCase().replaceAll(" ", "-");
  return photos.has(slug) ? `/crops/${slug}.jpg` : `/crops/${files[category] || "vegetable"}.svg`;
};
