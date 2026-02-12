import { useState, useEffect, useCallback } from "react";
import weddingBg1 from "@/assets/wedding-bg-1.jpg";
import weddingBg2 from "@/assets/wedding-bg-2.jpg";
import weddingBg3 from "@/assets/wedding-bg-3.jpg";
import RSVPModal from "@/components/RSVPModal";

const images = [weddingBg1, weddingBg2, weddingBg3];

const Index = () => {
  const [current, setCurrent] = useState(0);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Carousel Background */}
      {images.map((src, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out"
          style={{ opacity: current === i ? 1 : 0 }}
        >
          <img
            src={src}
            alt={`Wedding photo ${i + 1}`}
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      {/* Warm overlay */}
      <div className="absolute inset-0 bg-warm-dark/40" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
        {/* Names */}
        <p className="font-body text-xs uppercase tracking-[0.4em] text-cream/80 animate-fade-in">
          Estás invitado a la boda de
        </p>
        <h1
          className="mt-4 font-display text-6xl text-cream sm:text-8xl md:text-9xl animate-fade-in"
          style={{ animationDelay: "0.3s", opacity: 0 }}
        >
          Abby & Nate
        </h1>

        {/* Decorative line */}
        <div
          className="mt-6 h-px w-32 bg-cream/50 animate-fade-in"
          style={{ animationDelay: "0.6s", opacity: 0 }}
        />

        {/* RSVP Button */}
        <button
          onClick={() => setIsRsvpOpen(true)}
          className="mt-10 border border-cream/60 bg-cream/10 px-10 py-3 font-body text-xs uppercase tracking-[0.3em] text-cream backdrop-blur-sm transition-all duration-300 hover:bg-cream/25 hover:border-cream animate-slide-up"
          style={{ animationDelay: "0.9s", opacity: 0 }}
        >
          Confirmar Asistencia
        </button>
      </div>

      {/* Date - bottom left */}
      <div className="absolute bottom-8 left-8 z-10 animate-fade-in" style={{ animationDelay: "1.2s", opacity: 0 }}>
        <p className="font-heading text-lg font-light italic text-cream/90 sm:text-xl">
          11 de Marzo, 2026
        </p>
      </div>

      {/* Address - bottom right */}
      <div className="absolute bottom-8 right-8 z-10 text-right animate-fade-in" style={{ animationDelay: "1.2s", opacity: 0 }}>
        <p className="font-heading text-lg font-light italic text-cream/90 sm:text-xl">
          Carlos Pellegrini 157, Escobar
        </p>
      </div>

      {/* Carousel indicators */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              current === i ? "w-8 bg-cream/80" : "w-1.5 bg-cream/40"
            }`}
          />
        ))}
      </div>

      {/* RSVP Modal */}
      <RSVPModal open={isRsvpOpen} onOpenChange={setIsRsvpOpen} />
    </div>
  );
};

export default Index;
