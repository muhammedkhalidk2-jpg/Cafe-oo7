import { motion } from "motion/react";
import { Phone, MapPin, Clock, ArrowRight, ShieldCheck } from "lucide-react";

interface HeroSectionProps {
  onScrollToMenu: () => void;
  phone: string;
  address: string;
  mapLink: string;
}

export default function HeroSection({ onScrollToMenu, phone, address, mapLink }: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-natural-bg text-natural-text min-h-[90vh] flex items-center pt-28 pb-16">
      {/* Background Organic Sand Accent glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-natural-primary/5 via-transparent to-transparent opacity-80 pointer-events-none" />
      <div className="absolute -left-64 -bottom-64 w-128 h-128 bg-natural-muted/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Copywriting & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          
          {/* Natural Olive Premium Tag */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 border border-natural-primary/20 bg-natural-primary/5 px-4.5 py-2 rounded-full text-xs font-mono text-natural-primary tracking-wider uppercase font-semibold"
          >
            <ShieldCheck className="w-4 h-4 text-natural-secondary" />
            London Branch • Taste of Provence
          </motion.div>

          {/* Majestic Serif Title */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-4"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold tracking-tight leading-[1.05] text-natural-primary">
              CRAFTING THE <br className="hidden sm:inline" />
              <span className="text-natural-secondary italic">
                ULTIMATE MENU
              </span>
            </h1>
            <p className="font-sans text-stone-600 text-lg max-w-xl leading-relaxed">
              Enter the culinary oasis of <strong className="text-natural-primary font-bold">Cafe de Provence</strong>. UK&apos;s finest sanctuary serving premium-crafted savory burgers, delicious wraps, flaky parathas, and high-octane deals.
            </p>
          </motion.div>

          {/* Quick Info Badges in Warm Sands */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg text-sm"
          >
            <div className="flex items-center gap-3 bg-natural-muted/70 border border-natural-border p-3.5 rounded-[20px]">
              <Clock className="w-5 h-5 text-natural-primary shrink-0" />
              <div>
                <p className="font-semibold text-natural-primary text-sm">Operation Hours</p>
                <p className="text-xs text-stone-500 font-medium">1:00 PM – 2:00 AM Daily</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-natural-muted/70 border border-natural-border p-3.5 rounded-[20px]">
              <MapPin className="w-5 h-5 text-natural-secondary shrink-0" />
              <div>
                <p className="font-semibold text-natural-primary text-sm">Our HQ Location</p>
                <p className="text-xs text-stone-500 truncate max-w-[150px]">High Street, London</p>
              </div>
            </div>
          </motion.div>

          {/* Strategic Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-view-menu-btn"
              onClick={onScrollToMenu}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-natural-primary hover:bg-natural-primary/90 text-white font-bold rounded-full text-xs uppercase tracking-wider shadow-lg shadow-natural-primary/20 transition-all cursor-pointer hover:scale-102"
            >
              Explore the Menu
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              id="hero-call-btn"
              href={`tel:${phone}`}
              className="flex items-center justify-center gap-2 px-8 py-4 border border-natural-border bg-white hover:bg-natural-muted text-natural-primary font-bold rounded-full text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 text-natural-secondary" />
              Direct Operations Call
            </a>
          </motion.div>

          {/* Fast Navigation Buttons specifically highlighted for Burewala customers */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-4 pt-2 text-[11px] font-medium text-stone-500"
          >
            <a 
              id="hero-directions-link"
              href={mapLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-natural-primary transition-colors flex items-center gap-1.5 underline underline-offset-4"
            >
              <MapPin className="w-3.5 h-3.5 text-natural-secondary" /> GPS Coordinates Link
            </a>
            <span>•</span>
            <span>Free Fast Delivery in Local UK Areas</span>
          </motion.div>
        </div>

        {/* Right Side: Generated Image with Creative Warm Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 relative flex justify-center"
        >
          {/* Subtle Organic Shadow */}
          <div className="absolute inset-0 bg-natural-primary/5 blur-2xl rounded-[32px] pointer-events-none" />
          
          <div className="relative border border-natural-border bg-white p-4 rounded-[32px] shadow-sm overflow-hidden w-full max-w-sm sm:max-w-md lg:max-w-full">
            <div className="relative aspect-video lg:aspect-square overflow-hidden rounded-[24px] border border-natural-border/60">
              <img
                src="/src/assets/images/cafe_007_hero_1780640703811.png"
                alt="Cafe de Provence Signature Gourmet Patty Burger and Fries Platter"
                className="w-full h-full object-cover transform hover:scale-104 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-5 flex justify-between items-end">
                <span className="font-mono text-[9px] text-white bg-natural-secondary px-2.5 py-1 rounded-full uppercase tracking-widest font-bold">
                  RECIPE PROVENCE
                </span>
                <span className="text-xs font-serif font-semibold text-white">
                  Double Patty Tower & Loaded Fries
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
