import { MenuItem } from "../data";
import { Plus, Star } from "lucide-react";
import { motion } from "motion/react";

interface MenuItemCardProps {
  key?: string | number;
  item: MenuItem;
  onAddToOrder: (item: MenuItem, extraIds?: string[]) => void;
  onOpenCustomizer: (item: MenuItem) => void;
}

export default function MenuItemCard({ item, onAddToOrder, onOpenCustomizer }: MenuItemCardProps) {
  // Determine specialized tags/badges based on item names for visual flair
  const getBadgeType = () => {
    const name = item.name.toLowerCase();
    if (name.includes("jalapeno") || name.includes("fiery") || name.includes("hot") || name.includes("spicy")) {
      return { label: "Spicy 🔥", style: "border-natural-secondary/35 text-natural-secondary bg-natural-secondary/5" };
    }
    if (name.includes("pizza") || name.includes("fusion") || name.includes("achari") || name.includes("desi")) {
      return { label: "Elite Fusion ✨", style: "border-natural-primary/40 text-natural-primary bg-natural-primary/5" };
    }
    if (name.includes("signature") || name.includes("special") || name.includes("provence")) {
      return { label: "Specialty 👨‍🍳", style: "border-natural-secondary/50 text-white bg-natural-secondary" };
    }
    if (item.isPopular) {
      return { label: "Top Seller ⭐", style: "border-natural-primary/35 text-natural-primary bg-natural-primary/5" };
    }
    return null;
  };

  const badge = getBadgeType();

  return (
    <motion.div
      id={`menu-item-card-${item.id}`}
      layout
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group relative border border-natural-border bg-white rounded-[32px] overflow-hidden shadow-sm flex flex-col h-full"
    >
      {/* Light subtle border glow on hover */}
      <div className="absolute inset-0 border border-transparent group-hover:border-natural-primary/20 rounded-[32px] transition-colors pointer-events-none z-10" />

      {/* Item Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-natural-muted">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover transform group-hover:scale-104 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        {/* Subtle shadow overlay inside image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

        {/* Dynamic Badge Tags */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {badge && (
            <span className={`text-[10px] font-sans font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border inline-flex items-center gap-1 ${badge.style}`}>
              {badge.label}
            </span>
          )}
          {item.isPopular && !badge && (
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border border-natural-secondary/30 text-natural-secondary bg-natural-secondary/5 inline-flex items-center gap-1">
              <Star className="w-2.5 h-2.5 fill-natural-secondary text-transparent" /> MUST TRY
            </span>
          )}
        </div>

        {/* Float Category label in image bottom */}
        <span className="absolute bottom-3 right-3 text-[9px] font-sans uppercase font-bold tracking-widest text-[#FDFBF7] bg-natural-primary/90 px-3 py-1 rounded-full border border-none">
          {item.category}
        </span>
      </div>

      {/* Item Details */}
      <div className="p-6 flex flex-col flex-grow space-y-3 bg-white">
        
        {/* Name and Price Line */}
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-serif font-bold text-lg text-natural-primary group-hover:text-natural-secondary transition-colors leading-snug">
            {item.name}
          </h3>
          <div className="text-right shrink-0">
            <span className="font-serif text-xl font-bold text-natural-secondary ml-0.5">£{item.price.toFixed(2)}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-stone-600 leading-relaxed font-sans line-clamp-3">
          {item.description}
        </p>

        {/* Filler spacer */}
        <div className="flex-grow" />

        {/* Interactive Buttons - Styled with elegant rounded pill elements */}
        <div className="grid grid-cols-12 gap-2 pt-4 border-t border-natural-border/60">
          
          {/* Quick Instantly Add */}
          <button
            id={`add-btn-${item.id}`}
            onClick={() => onAddToOrder(item)}
            className="col-span-8 flex items-center justify-center gap-1.5 px-3 py-2.5 bg-natural-primary hover:bg-natural-primary/90 text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer active:scale-95 font-sans"
          >
            <Plus className="w-3.5 h-3.5" />
            Quick Add
          </button>

          {/* Customize / Select extras */}
          <button
            id={`custom-btn-${item.id}`}
            onClick={() => onOpenCustomizer(item)}
            className="col-span-4 flex items-center justify-center px-1 py-2.5 bg-white border border-natural-border hover:bg-natural-muted text-natural-primary text-[10px] font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer font-sans active:scale-95"
            title="Customise with drinks, cheese, patties..."
          >
            Modify
          </button>

        </div>

      </div>
    </motion.div>
  );
}
