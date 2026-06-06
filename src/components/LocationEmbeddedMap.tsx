import { MapPin, Navigation, Map, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";

interface LocationEmbeddedMapProps {
  address: string;
  mapLink: string;
}

export default function LocationEmbeddedMap({ address, mapLink }: LocationEmbeddedMapProps) {
  // Embbed standard google map coordinates of London, UK.
  const embeddedMapUrl = "https://maps.google.com/maps?q=High%20Street%20London%20UK&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section id="location" className="w-full py-16 bg-natural-bg text-natural-text relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-natural-primary/5 via-transparent to-transparent opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-12">
          <span className="font-sans text-xs text-natural-secondary uppercase tracking-widest block font-bold">
            VISIT OUR COZY BISTRO
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-natural-primary">
            Directions to Cafe de Provence
          </h2>
          <div className="w-12 h-1 bg-natural-secondary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-sans">
          
          {/* Left: Contact Info details */}
          <div className="lg:col-span-5 bg-white border border-natural-border p-6 sm:p-8 rounded-[32px] flex flex-col justify-between space-y-6 shadow-sm">
            <div className="space-y-6">
              
              <div className="inline-flex items-center gap-2 border border-natural-primary/20 bg-natural-primary/5 px-3 py-1.5 rounded-full text-[10px] font-sans text-natural-primary uppercase tracking-widest font-bold">
                <ShieldAlert className="w-3.5 h-3.5 text-natural-secondary" /> Bistro Coordinates Established
              </div>

              {/* Physical Address info */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-natural-primary/5 rounded-2xl border border-natural-primary/25 text-natural-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-natural-primary mb-1">Located At</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {address}
                  </p>
                  <p className="text-xs text-stone-400 mt-1">
                    London, United Kingdom
                  </p>
                </div>
              </div>

              {/* Landmark info */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-natural-primary/5 rounded-2xl border border-natural-primary/25 text-natural-primary shrink-0">
                  <Navigation className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-natural-primary mb-1">Strategic Landmark</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Look for the iconic rustic wooden signboard on High Street, close to major shopping spots and scenic coordinates of Provence Square.
                  </p>
                </div>
              </div>

              {/* Family Hall details */}
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-natural-primary/5 rounded-2xl border border-natural-primary/25 text-natural-primary shrink-0">
                  <Map className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-natural-primary mb-1">Dine-in House</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Spacious premium cozy dining. Ideal for family dinners, dates, and pleasant coffee afternoons.
                  </p>
                </div>
              </div>

            </div>

            {/* Launch GPS Actions */}
            <div className="pt-6 border-t border-natural-border/60">
              <a
                id="maps-directions-link-action"
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 bg-natural-primary hover:bg-natural-primary/95 text-white rounded-full text-xs uppercase tracking-wider font-bold transition-all cursor-pointer shadow-md"
              >
                <Navigation className="w-4 h-4 fill-current" />
                Open GPS Navigation
              </a>
            </div>

          </div>

          {/* Right: Embedded Live Iframe Map representing Burewala */}
          <div className="lg:col-span-7 bg-white border border-natural-border p-4 rounded-[32px] min-h-[350px] lg:min-h-[440px] relative overflow-hidden flex flex-col shadow-sm">
            <div className="relative flex-grow w-full rounded-[24px] overflow-hidden border border-natural-border">
              <iframe
                title="Cafe de Provence UK GPS Location"
                src={embeddedMapUrl}
                className="absolute inset-0 w-full h-full border-0 focus:outline-none"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-white/90 border border-natural-border px-3.5 py-1.5 rounded-full text-[10px] font-sans font-bold uppercase text-natural-secondary tracking-widest pointer-events-none shadow-sm">
                🛰️ GPS Live Live
              </div>
            </div>
            
            {/* Map footer directions note */}
            <div className="flex justify-between items-center text-[11px] font-sans font-bold uppercase tracking-wider text-stone-500 mt-3 px-2">
              <span className="flex items-center gap-1">📍 High Street adjacent</span>
              <span className="text-natural-primary">Deliveries Active 🏍️</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
