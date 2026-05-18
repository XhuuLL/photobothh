import { useFiltersStore } from "@/providers/filters-store-provider";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { PhotostripStickers } from "./photostrip-stickers";

const colors = [
  "#000",
  "#F6F0F0",
  "#F2E2B1",
  "#C7D9DD",
  "#EEF1DA",
  "#EDE8DC",
  "#FDB7EA",
];

const filters = [
  "black-and-white",
  "sepia",
  "warm",
  "cold",
  "cool",
  "no-filter",
];

export const Filters = () => {
  const {
    photostrip,
    setPhotostrip,
    background,
    setBackground,
    filter,
    setFilter,
    dateEnabled,
    setDateEnabled,
    // PERUBAHAN: Pastikan title & subtitle ditarik dari store
    title,
    setTitle,
    subtitle,
    setSubtitle,
  } = useFiltersStore((store) => store);

  return (
    <div className="order-1 w-full max-w-[350px] divide-y-2 self-center">
      
      {/* KUSTOMISASI TEKS */}
      <div className="pb-5">
        <h3 className="font-serif text-2xl font-bold mb-4">Customization</h3>
        <p className="font-bold text-xs tracking-widest uppercase mb-3">Text</p>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Tittle"
            value={title || ""}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all"
          />
          <input
            type="text"
            placeholder="Subtitle"
            value={subtitle || ""}
            onChange={(e) => setSubtitle(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all"
          />
        </div>
      </div>

      <div className="py-5">
        <p className="font-bold text-xs tracking-widest uppercase mb-3">Stickers</p>
        <PhotostripStickers />
      </div>
      
      <div className="py-5">
        <p className="font-bold text-xs tracking-widest uppercase mb-3">Photostrip</p>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <button
              key={color}
              className={`flex aspect-square w-8 items-center justify-center rounded-full border md:w-12 transition-all hover:scale-105 ${
                photostrip === color ? "border-2 border-black" : ""
              }`}
              style={{ backgroundColor: color }}
              onClick={() => setPhotostrip(color)}
            >
              {photostrip === color && (
                <Check className={`h-5 w-5 ${color === "#000" ? "text-white" : "text-black"}`} />
              )}
            </button>
          ))}
        </div>
      </div>
      
      <div className="py-5">
        <p className="font-bold text-xs tracking-widest uppercase mb-3">Background</p>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <button
              key={color}
              className={`flex aspect-square w-8 items-center justify-center rounded-full border md:w-12 transition-all hover:scale-105 ${
                background === color ? "border-2 border-black" : ""
              }`}
              style={{ backgroundColor: color }}
              onClick={() => setBackground(color)}
            >
              {background === color && (
                <Check className={`h-5 w-5 ${color === "#000" ? "text-white" : "text-black"}`} />
              )}
            </button>
          ))}
        </div>
      </div>
      
      <div className="py-5">
        <p className="font-bold text-xs tracking-widest uppercase mb-3">Filters</p>
        <div className="flex flex-wrap gap-3">
          {filters.map((filt) => (
            <button
              key={filt}
              onClick={() => setFilter(filt)}
              className={cn(
                "rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-black transition-all hover:bg-gray-300",
                filter === filt && "bg-[#3b3b3b] text-white hover:bg-black",
              )}
            >
              {filt}
            </button>
          ))}
        </div>
      </div>
      
      <div className="pt-5">
        <div className="flex items-center space-x-3">
          <Switch
            id="display-toggle"
            checked={dateEnabled}
            onCheckedChange={setDateEnabled}
            className="data-[state=checked]:bg-[#3b3b3b]"
          />
          <label
            htmlFor="display-toggle"
            className="cursor-pointer font-bold text-sm tracking-widest uppercase"
          >
            Enable Date
          </label>
        </div>
      </div>
    </div>
  );
};