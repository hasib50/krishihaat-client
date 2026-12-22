// Drawn pictures used when a batch or crop has no uploaded image
const files = { Fruit: "fruit", Vegetable: "vegetable", "Rice & Grain": "rice", Fish: "fish", "Honey & Dairy": "honey", Spice: "spice" };
export const art = (category) => `/crops/${files[category] || "vegetable"}.svg`;
