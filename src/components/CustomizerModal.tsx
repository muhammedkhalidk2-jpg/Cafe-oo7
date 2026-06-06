import { MenuItem, ADD_ONS, AddOnItem } from "../data";
import { useState, useEffect } from "react";
import { X, Plus, Minus, Check, ThumbsUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CustomizerModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (item: MenuItem, quantity: number, selectedAddOns: AddOnItem[]) => void;
}

export default function CustomizerModal({ item, isOpen, onClose, onConfirm }: CustomizerModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);

  // Reset state when modal opens for a new item
  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSelectedAddOnIds([]);
    }
  }, [item, isOpen]);

  if (!item || !isOpen) return null;

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Calculate price
  const addOnsTotal = ADD_ONS.filter((a) => selectedAddOnIds.includes(a.id)).reduce(
    (acc, curr) => acc + curr.price,
    0
  );
  const singleItemTotal = item.price + addOnsTotal;
  const grandTotal = singleItemTotal * quantity;

  // Group add-ons by category for professional layout
  const categories: ("Dips" | "Extras" | "Beverages")[] = ["Extras", "Dips", "Beverages"];

  const handleAdd = () => {
    const selectedObjects = ADD_ONS.filter((a) => selectedAddOnIds.includes(a.id));
    onConfirm(item, quantity, selectedObjects);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-natural-primary/30 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative bg-white border border-natural-border rounded-[32px] overflow-hidden shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col text-natural-text z-10"
        >
          {/* Header Image Header */}
          <div className="relative h-44 shrink-0 bg-natural-muted">
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover opacity-90"
              referrerPolicy="no-referrer"
            />
            {/* Soft gradient to keep the title readable with dark brand contrast overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-black/20" />
            
            <button
              id="close-customizer-btn-top"
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white border border-natural-border rounded-full text-stone-700 hover:text-natural-primary transition-all cursor-pointer shadow-sm"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title inside header to save layout vertical space */}
            <div className="absolute bottom-4 left-6 right-6">
              <span className="font-sans text-[9px] uppercase tracking-widest text-[#FDFBF7] bg-[#5A5A40] px-3 py-1 rounded-full font-bold">
                SELECT PRESETS OR CUSTOMIZATIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold mt-2 text-natural-primary truncate drop-shadow-sm">
                Customize {item.name}
              </h2>
            </div>
          </div>

          {/* Scrollable Contents of Addons */}
          <div className="flex-grow overflow-y-auto p-6 space-y-6">
            <div className="border-b border-natural-border/60 pb-4">
              <p className="text-xs text-stone-600 leading-relaxed font-sans">
                {item.description}
              </p>
              <div className="flex justify-between items-center mt-3 text-sm">
                <span className="text-stone-500 font-medium">Base Unit Price</span>
                <span className="font-serif font-bold text-natural-primary">£{item.price.toFixed(2)}</span>
              </div>
            </div>

            {/* Lists categorized */}
            {categories.map((category) => {
              const items = ADD_ONS.filter((a) => a.category === category);
              return (
                <div key={category} className="space-y-3">
                  <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-natural-primary border-l-2 border-natural-primary pl-2">
                    Add-ons: {category}
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    {items.map((addOn) => {
                      const isSelected = selectedAddOnIds.includes(addOn.id);
                      return (
                        <div
                          key={addOn.id}
                          id={`addon-row-${addOn.id}`}
                          onClick={() => toggleAddOn(addOn.id)}
                          className={`flex items-center justify-between p-3.5 rounded-[20px] border transition-all cursor-pointer select-none active:scale-98 ${
                            isSelected
                              ? "border-natural-secondary bg-natural-secondary/5 text-natural-primary"
                              : "border-natural-border bg-white hover:bg-natural-muted text-stone-700"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                isSelected
                                  ? "border-natural-secondary bg-natural-secondary text-white"
                                  : "border-natural-border bg-natural-muted"
                              }`}
                            >
                              {isSelected && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                            </div>
                            <span className="text-sm font-semibold">{addOn.name}</span>
                          </div>
                          <span className="font-serif text-xs text-stone-500">
                            +£{addOn.price.toFixed(2)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Controls: Quantity, Action button */}
          <div className="shrink-0 p-6 border-t border-natural-border bg-natural-muted/50 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              {/* Quantity Changer */}
              <div className="flex items-center gap-1 bg-white rounded-full p-1 border border-natural-border">
                <button
                  id="customizer-qty-minus"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-natural-muted text-stone-500 hover:text-natural-primary rounded-full transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-serif font-bold text-sm w-8 text-center text-natural-primary">
                  {quantity}
                </span>
                <button
                  id="customizer-qty-plus"
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 hover:bg-natural-muted text-stone-500 hover:text-natural-primary rounded-full transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Dynamic Live Subtotal display */}
              <div className="text-right">
                <span className="text-xs text-stone-500 block font-sans">Operating Subtotal</span>
                <span className="font-serif text-2xl font-bold text-natural-secondary">
                  £{grandTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Add to order action */}
            <button
              id="confirm-customizer-btn"
              onClick={handleAdd}
              className="w-full flex items-center justify-center gap-2 py-4 bg-natural-primary hover:bg-natural-primary/95 text-white font-bold rounded-full text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-natural-primary/20 cursor-pointer font-sans active:scale-98"
            >
              <ThumbsUp className="w-4 h-4" />
              Confirm Selection (+£{grandTotal.toFixed(2)})
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
