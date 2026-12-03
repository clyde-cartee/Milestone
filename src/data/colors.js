// colors.js: the 12 colors a player can paint their hero with, and which part gets which color at the start.

export const PALETTE = [
  { name: "Forest", hex: "#1f9d55" },
  { name: "Teal", hex: "#19a89a" },
  { name: "Sky", hex: "#3b6fb6" },
  { name: "Violet", hex: "#7a4fc9" },
  { name: "Rose", hex: "#e86fa6" },
  { name: "Crimson", hex: "#b4232f" },
  { name: "Ember", hex: "#e07a2e" },
  { name: "Gold", hex: "#f2c94c" },
  { name: "Sand", hex: "#c68a5a" },
  { name: "Bark", hex: "#4a2511" },
  { name: "Silver", hex: "#e6e6ef" },
  { name: "Shadow", hex: "#2b2b2b" },
];

// The body parts you can recolor. Each key matches a CSS variable on the hero, like --skin.
export const PARTS = [
  { key: "skin", label: "Skin" },
  { key: "shirt", label: "Shirt" },
  { key: "sleeves", label: "Sleeves" },
  { key: "pants", label: "Pants" },
  { key: "cape", label: "Cape" },
];

export const DEFAULT_COLORS = {
  skin: "#1f9d55",
  shirt: "#e6e6ef",
  sleeves: "#19a89a",
  pants: "#4a2511",
  cape: "#b4232f",
};
