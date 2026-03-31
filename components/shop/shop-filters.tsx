"use client";

import { products } from "@/lib/products";

interface ShopFiltersProps {
  selectedMaterials: string[];
  setSelectedMaterials: (materials: string[]) => void;
  selectedColors: string[];
  setSelectedColors: (colors: string[]) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
}

export function ShopFilters({
  selectedMaterials,
  setSelectedMaterials,
  selectedColors,
  setSelectedColors,
  priceRange,
  setPriceRange,
}: ShopFiltersProps) {
  const materials = [...new Set(products.map((p) => p.material))];
  const colors = [...new Set(products.map((p) => p.color))];

  const toggleMaterial = (material: string) => {
    setSelectedMaterials(
      selectedMaterials.includes(material)
        ? selectedMaterials.filter((m) => m !== material)
        : [...selectedMaterials, material],
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors(
      selectedColors.includes(color)
        ? selectedColors.filter((c) => c !== color)
        : [...selectedColors, color],
    );
  };

  return (
    <div className="space-y-8">
      {/* 🔥 PRICE RANGE */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-foreground">Price Range</h3>

        <div className="space-y-4">
          {/* DISPLAY */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>

          {/* SLIDER */}
          <input
            type="range"
            min={0}
            max={2000}
            step={10}
            value={priceRange[1] ?? 0}
            onChange={(e) => {
              const val = Number(e.target.value);
              setPriceRange([priceRange[0], val]);
            }}
            className="w-full h-1 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
          />

          {/* INPUTS */}
          <div className="flex gap-2">
            <input
              type="number"
              value={priceRange[0]}
              onChange={(e) => {
                const val = Number(e.target.value) || 0;
                setPriceRange([Math.min(val, priceRange[1]), priceRange[1]]);
              }}
              className="w-full px-3 py-2 text-sm border border-border rounded bg-background text-foreground"
            />

            <input
              type="number"
              value={priceRange[1]}
              onChange={(e) => {
                const val = Number(e.target.value) || 0;
                setPriceRange([priceRange[0], Math.max(val, priceRange[0])]);
              }}
              className="w-full px-3 py-2 text-sm border border-border rounded bg-background text-foreground"
            />
          </div>
        </div>
      </div>

      {/* MATERIAL */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-foreground">Material</h3>
        <div className="space-y-3">
          {materials.map((material) => (
            <label
              key={material}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedMaterials.includes(material)}
                onChange={() => toggleMaterial(material)}
              />
              <span className="text-sm text-foreground">{material}</span>
            </label>
          ))}
        </div>
      </div>

      {/* COLOR */}
      <div>
        <h3 className="font-serif text-lg mb-4 text-foreground">Color</h3>
        <div className="space-y-3">
          {colors.map((color) => (
            <label
              key={color}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedColors.includes(color)}
                onChange={() => toggleColor(color)}
              />
              <span className="text-sm text-foreground">{color}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
