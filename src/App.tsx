import { useState, useRef } from "react";
import { MENU_ITEMS, ADD_ONS, MenuItem, AddOnItem } from "./data";
import { 
  ShoppingBag, 
  Phone, 
  MapPin, 
  Search, 
  Clock, 
  Layers, 
  Plus, 
  X,
  Menu
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import HeroSection from "./components/HeroSection";
import MenuItemCard from "./components/MenuItemCard";
import CustomizerModal from "./components/CustomizerModal";
import OrderDrawer, { CartItem } from "./components/OrderDrawer";
import LocationEmbeddedMap from "./components/LocationEmbeddedMap";

const CAFE_PHONE = "+44 20 7946 0007";
const CAFE_ADDRESS = "Cafe de Provence, 42 High Street, Provence Square, London, United Kingdom";
const CAFE_MAP_LINK = "https://maps.google.com/?q=Cafe+de+Provence+London";

export default function App() {
  const [currentCategory, setCurrentCategory] = useState<"All" | "Burgers" | "Wraps & Rolls" | "Snacks & Add-ons" | "Deals">("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [customizerItem, setCustomizerItem] = useState<MenuItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuSectionRef = useRef<HTMLDivElement>(null);

  const scrollToMenu = () => {
    menuSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOpenCustomizer = (item: MenuItem) => {
    setCustomizerItem(item);
    setIsCustomizerOpen(true);
  };

  // Safe customizable addition
  const handleAddCustomizedToCart = (item: MenuItem, quantity: number, selectedAddOns: AddOnItem[]) => {
    const addOnSortedIds = selectedAddOns.map(a => a.id).sort().join("-");
    const cartId = `${item.id}-${addOnSortedIds || "plain"}`;

    const addOnsPrice = selectedAddOns.reduce((acc, curr) => acc + curr.price, 0);
    const itemPriceWithAddOns = item.price + addOnsPrice;

    setCartItems(prev => {
      const existing = prev.find(ci => ci.cartId === cartId);
      if (existing) {
        return prev.map(ci => 
          ci.cartId === cartId 
            ? { ...ci, quantity: ci.quantity + quantity } 
            : ci
        );
      } else {
        return [...prev, {
          cartId,
          item,
          quantity,
          addOns: selectedAddOns,
          itemPriceWithAddOns
        }];
      }
    });

    setIsCartOpen(true); // Open drawer instantly to show update
  };

  const handleQuickAdd = (item: MenuItem) => {
    handleAddCustomizedToCart(item, 1, []);
  };

  // Standalone Add-on store quick add
  const handleAddStandaloneAddOn = (addOn: AddOnItem) => {
    // We represent a standalone add-on as a MenuItem key
    const simulatedItem: MenuItem = {
      id: addOn.id,
      name: addOn.name,
      description: `Delicious independent side element. Category: ${addOn.category}`,
      price: addOn.price,
      category: "Snacks & Add-ons", // Fallback menu category
      imageUrl: addOn.category === "Beverages"
        ? "/src/assets/images/cold_beverages_1780642076326.png"
        : "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=200", 
    };
    handleAddCustomizedToCart(simulatedItem, 1, []);
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCartItems(prev => 
      prev.map(ci => {
        if (ci.cartId === cartId) {
          const newQty = ci.quantity + delta;
          return newQty > 0 ? { ...ci, quantity: newQty } : ci;
        }
        return ci;
      }).filter(ci => ci.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems(prev => prev.filter(ci => ci.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Filter items based on active search category
  const filteredMenuItems = MENU_ITEMS.filter(item => {
    const matchesCategory = currentCategory === "All" || item.category === currentCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotalQty = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const cartSubtotalPrice = cartItems.reduce((acc, curr) => acc + curr.itemPriceWithAddOns * curr.quantity, 0);

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans scroll-smooth selection:bg-natural-secondary selection:text-white">
      
      {/* PROFESSIONAL STICKY HEADER */}
      <header className="fixed top-0 inset-x-0 bg-white/90 backdrop-blur-md border-b border-natural-border z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand with 'P' motif */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-natural-primary text-white flex items-center justify-center font-serif italic font-bold text-xl hover:rotate-6 transition-transform shadow-sm">
              P
            </div>
            <div className="leading-none text-left">
              <span className="font-serif font-bold text-lg text-natural-primary group-hover:text-natural-secondary transition-colors uppercase tracking-tight block">
                Cafe de Provence
              </span>
              <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#5A5A40] opacity-65 block mt-0.5">
                UK&apos;s Finest Food
              </span>
            </div>
          </a>

          {/* Central navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-[11px] font-bold uppercase tracking-wider text-stone-600">
            <a href="#" className="hover:text-natural-primary transition-colors">Home</a>
            <button onClick={scrollToMenu} className="hover:text-natural-primary transition-colors cursor-pointer">Digital Menu</button>
            <a href="#location" className="hover:text-natural-primary transition-colors">Our Location</a>
            <a href={`tel:${CAFE_PHONE}`} className="hover:text-natural-secondary transition-colors flex items-center gap-1.5 text-natural-primary font-bold">
              <Phone className="w-3.5 h-3.5" /> {CAFE_PHONE}
            </a>
          </nav>

          {/* Action Hubs */}
          <div className="flex items-center gap-3">
            
            {/* Direct Call Button */}
            <a
              id="header-shortcut-call"
              href={`tel:${CAFE_PHONE}`}
              className="hidden lg:flex items-center gap-2 px-5 py-2.5 border border-natural-border bg-white hover:bg-natural-muted text-natural-primary font-bold rounded-full text-[11px] uppercase tracking-wider transition-all"
              title="Shortcut Hotline Call"
            >
              <Phone className="w-3.5 h-3.5 text-natural-secondary" />
              Call Bistro Hotline
            </a>

            {/* Glowing Shopping Cart Trigger */}
            <button
              id="header-cart-trigger"
              onClick={() => setIsCartOpen(true)}
              className="relative p-3.5 bg-natural-primary hover:bg-natural-primary/95 text-white rounded-full transition-all cursor-pointer flex items-center justify-center shadow-md active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              {cartTotalQty > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-natural-secondary text-white border border-white rounded-full font-serif font-bold text-[10px] h-5 w-5 flex items-center justify-center animate-bounce shadow-md">
                  {cartTotalQty}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle button */}
            <button
              id="mobile-nav-toggle"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="md:hidden p-2.5 bg-white border border-natural-border rounded-full text-stone-500 hover:text-natural-primary transition-colors cursor-pointer shadow-sm"
            >
              <Menu className="w-4 h-4" />
            </button>

          </div>

        </div>

        {/* Mobile menu expanded state */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-natural-border bg-white px-6 py-4 space-y-4 shadow-inner"
            >
              <div className="flex flex-col gap-3.5 text-xs font-bold uppercase tracking-wider">
                <a 
                  href="#" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-stone-700 hover:text-natural-primary py-1 border-b border-natural-border"
                >
                  Home
                </a>
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToMenu();
                  }}
                  className="text-left text-stone-700 hover:text-natural-primary py-1 border-b border-natural-border cursor-pointer"
                >
                  Digital Menu
                </button>
                <a 
                  href="#location" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-stone-700 hover:text-natural-primary py-1 border-b border-natural-border"
                >
                  Our Location
                </a>
                <a 
                  href={`tel:${CAFE_PHONE}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-natural-primary py-2"
                >
                  <Phone className="w-4 h-4 text-natural-secondary" /> {CAFE_PHONE} (Call Directly)
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* LANDING HERO BANNER */}
      <HeroSection 
        onScrollToMenu={scrollToMenu}
        phone={CAFE_PHONE}
        address={CAFE_ADDRESS}
        mapLink={CAFE_MAP_LINK}
      />

      {/* CORE MENU SECTION (DIGITAL CATALOG) */}
      <div id="digital-menu" ref={menuSectionRef} className="bg-natural-muted/50 border-t border-natural-border py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
          
          {/* Subtitle decoration and search search */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-natural-border/60 pb-8">
            <div className="space-y-2">
              <span className="font-sans text-xs text-natural-secondary uppercase tracking-widest block font-bold">
                INTELLIGENT FLAVOR CLASSIFICATION
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-natural-primary leading-none">
                Decoded Menu
              </h2>
              <p className="text-xs text-stone-600 max-w-md">
                All food products listed are cooked using clean oil and hand-milled spices, prepared on the spot in maximum hygienic criteria.
              </p>
            </div>

            {/* Custom search bar */}
            <div className="relative w-full md:max-w-xs shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                id="menu-search-input"
                type="text"
                placeholder="Query burgers, fries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-natural-border focus:border-natural-primary focus:ring-1 focus:ring-natural-primary rounded-full pl-10 pr-10 py-3 text-xs text-stone-900 placeholder-stone-400 focus:outline-none transition-all font-sans font-semibold"
              />
              {searchTerm && (
                <button
                  id="clear-search-btn"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-4.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-natural-primary text-xs cursor-pointer font-bold font-sans"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* SENSATIONAL TAB SELECTORS */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none select-none">
            {(["All", "Burgers", "Wraps & Rolls", "Snacks & Add-ons", "Deals"] as const).map(category => (
              <button
                key={category}
                id={`tab-category-${category.replace(/\s+/g, "-")}`}
                onClick={() => setCurrentCategory(category)}
                className={`px-5 py-3 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer font-sans border uppercase tracking-wider ${
                  currentCategory === category
                    ? "bg-natural-primary border-natural-primary text-white font-bold shadow-md hover:opacity-95"
                    : "bg-white border-natural-border text-stone-600 hover:text-natural-primary hover:border-natural-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* EXQUISITE BENTO GRID OF CATEGORIZED FOODS */}
          {filteredMenuItems.length === 0 ? (
            <div className="py-24 text-center space-y-3 font-sans">
              <span className="text-xl">🕵️‍♂️</span>
              <p className="font-serif font-bold text-lg text-natural-primary">No Items Match Your Query</p>
              <p className="text-xs text-stone-500 max-w-xs mx-auto leading-relaxed">
                We couldn&apos;t find any item matching <span className="text-natural-secondary font-bold">&quot;{searchTerm}&quot;</span>. Try querying different secret codewords like burgers, wings, or rolls.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMenuItems.map(item => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onAddToOrder={handleQuickAdd}
                  onOpenCustomizer={handleOpenCustomizer}
                />
              ))}
            </div>
          )}

          {/* STANDALONE ADD-ONS & EXTRA OPERATIONS SIDE BAR SECTION */}
          <div className="pt-12 mt-12 border-t border-natural-border/60 space-y-6 font-sans">
            <div className="space-y-1 text-left">
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#5A5A40] font-bold block">
                EXTRA ADDITIONS & DRINK REGISTRIES
              </span>
              <h3 className="text-2xl font-serif font-bold text-natural-primary">
                Add-ons Store
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed max-w-md">
                Want to supercharge your combo or add premium dips on the side? Tap below to add extra items directly to your active order basket.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Extras Column */}
              <div className="bg-white border border-natural-border p-6 rounded-[32px] space-y-4 shadow-sm">
                <h4 className="text-xs font-sans font-bold uppercase text-natural-primary tracking-widest border-b border-natural-border/60 pb-3 pl-2 border-l-2 border-natural-secondary">
                  🍔 Extra Additions
                </h4>
                <div className="space-y-2">
                  {ADD_ONS.filter(a => a.category === "Extras").map(addOn => (
                    <div 
                      key={addOn.id} 
                      onClick={() => handleAddStandaloneAddOn(addOn)}
                      className="flex justify-between items-center p-3 rounded-full border border-natural-border hover:border-natural-primary bg-white hover:bg-natural-muted cursor-pointer transition-all active:scale-98 group shadow-sm"
                    >
                      <span className="text-xs font-semibold text-stone-700 group-hover:text-stone-900">{addOn.name}</span>
                      <div className="flex items-center gap-2 font-serif text-xs font-bold">
                        <span className="text-natural-secondary">+£{addOn.price.toFixed(2)}</span>
                        <div className="p-1 bg-natural-muted rounded-full border border-natural-border text-stone-500 group-hover:text-natural-primary shrink-0">
                          <Plus className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dips Column */}
              <div className="bg-white border border-natural-border p-6 rounded-[32px] space-y-4 shadow-sm">
                <h4 className="text-xs font-sans font-bold uppercase text-natural-primary tracking-widest border-b border-natural-border/60 pb-3 pl-2 border-l-2 border-natural-secondary">
                  🍯 Gourmet Dip Cups
                </h4>
                <div className="space-y-2">
                  {ADD_ONS.filter(a => a.category === "Dips").map(addOn => (
                    <div 
                      key={addOn.id} 
                      onClick={() => handleAddStandaloneAddOn(addOn)}
                      className="flex justify-between items-center p-3 rounded-full border border-natural-border hover:border-natural-primary bg-white hover:bg-natural-muted cursor-pointer transition-all active:scale-98 group shadow-sm"
                    >
                      <span className="text-xs font-semibold text-stone-700 group-hover:text-stone-900">{addOn.name}</span>
                      <div className="flex items-center gap-2 font-serif text-xs font-bold">
                        <span className="text-natural-secondary">+£{addOn.price.toFixed(2)}</span>
                        <div className="p-1 bg-natural-muted rounded-full border border-natural-border text-stone-500 group-hover:text-natural-primary shrink-0">
                          <Plus className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Beverages Column */}
              <div className="bg-white border border-natural-border p-6 rounded-[32px] space-y-4 shadow-sm">
                <h4 className="text-xs font-sans font-bold uppercase text-natural-primary tracking-widest border-b border-natural-border/60 pb-3 flex items-center gap-2 pl-2 border-l-2 border-natural-secondary">
                  <span className="w-6 h-6 rounded-full overflow-hidden inline-block border border-natural-secondary/30 shadow-inner group-hover:scale-105 transition-transform shrink-0">
                    <img 
                      src="/src/assets/images/cold_beverages_1780642076326.png" 
                      alt="Cold Beverages" 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  </span>
                  Cold Beverages
                </h4>
                <div className="space-y-2">
                  {ADD_ONS.filter(a => a.category === "Beverages").map(addOn => (
                    <div 
                      key={addOn.id} 
                      onClick={() => handleAddStandaloneAddOn(addOn)}
                      className="flex justify-between items-center p-3 rounded-full border border-natural-border hover:border-natural-primary bg-white hover:bg-natural-muted cursor-pointer transition-all active:scale-98 group shadow-sm"
                    >
                      <span className="text-xs font-semibold text-stone-700 group-hover:text-stone-900">{addOn.name}</span>
                      <div className="flex items-center gap-2 font-serif text-xs font-bold">
                        <span className="text-natural-secondary">+£{addOn.price.toFixed(2)}</span>
                        <div className="p-1 bg-natural-muted rounded-full border border-natural-border text-stone-500 group-hover:text-natural-primary shrink-0">
                          <Plus className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* CORE GPS DIRECTIONS / REAL MAPS EMBED */}
      <LocationEmbeddedMap address={CAFE_ADDRESS} mapLink={CAFE_MAP_LINK} />

      {/* PROFESSIONAL FOOTER */}
      <footer className="bg-white border-t border-natural-border py-12 text-stone-500 text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-4 space-y-2 text-center md:text-left">
            <span className="font-serif font-bold text-natural-primary text-xl tracking-wider block uppercase">
              Cafe de Provence
            </span>
            <p className="text-stone-600 text-xs leading-relaxed max-w-xs">
              The premier culinary sanctuary in the UK, serving gourmet delights with fresh quality ingredients.
            </p>
          </div>

          <div className="md:col-span-4 shrink-0 text-center font-sans space-y-1.5 text-xs">
            <p className="text-stone-700 font-bold block mb-1 font-serif text-sm">📋 CLASSIFIED SCHEDULE</p>
            <p className="font-medium text-stone-600">Mon – Sun: 1:00 PM – 2:00 AM</p>
            <p className="font-medium text-stone-600">Direct Hotline: {CAFE_PHONE}</p>
          </div>

          <div className="md:col-span-4 text-center md:text-right space-y-2 text-stone-500">
            <p>© {new Date().getFullYear()} Cafe de Provence. All Rights Reserved.</p>
            <p className="text-[10px] text-stone-400">
              Designed with tactical organic layouts for premium mobile & desktop screens.
            </p>
          </div>

        </div>
      </footer>

      {/* ACTIVE SHOPPING BASKET DRAWER (COMPILING WORKFLOW) */}
      <OrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        phone={CAFE_PHONE}
      />

      {/* INTERACTIVE CUSTOMIZER DETAILS POPUP */}
      <CustomizerModal
        item={customizerItem}
        isOpen={isCustomizerOpen}
        onClose={() => {
          setIsCustomizerOpen(false);
          setCustomizerItem(null);
        }}
        onConfirm={handleAddCustomizedToCart}
      />

      {/* PERSISTENT MOBILE BOTTOM CART FLOATER BUTTON */}
      {cartTotalQty > 0 && !isCartOpen && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 right-6 z-30 md:hidden"
        >
          <button
            id="mobile-sticky-cart-trigger"
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-3 px-6 py-4.5 bg-natural-secondary hover:bg-natural-secondary/95 text-white font-bold font-sans rounded-full shadow-lg transition-transform active:scale-95 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Active Basket ({cartTotalQty})</span>
            <span className="font-serif bg-natural-primary text-white px-3 py-1 rounded-full text-xs ml-1 font-bold">
              £{cartSubtotalPrice.toFixed(2)}
            </span>
          </button>
        </motion.div>
      )}

    </div>
  );
}
