import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  const scrollToDonate = () => {
    document.getElementById("donate")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-card overflow-hidden">
      {/* Decorative top border */}
      <div className="h-1.5 bg-saffron-gradient w-full" />

      {/* Hero image */}
      <div
        className="relative w-full"
        style={{ maxHeight: "540px", overflow: "hidden" }}
      >
        <img
          src="/assets/krishna-cow.jpg"
          alt="Krishna with Holy Cow — Gau Mata"
          className="w-full object-cover object-center"
          style={{ maxHeight: "540px" }}
        />
        {/* Gradient overlay at bottom for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 40%, oklch(0.995 0.03 74 / 0.92) 100%)",
          }}
        />

        {/* Overlaid tagline */}
        <motion.div
          className="absolute bottom-8 left-0 right-0 text-center px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="font-display text-2xl md:text-3xl font-bold text-primary drop-shadow-sm">
            पुण्य करो, गौ माता को बचाओ
          </p>
          <p className="font-body text-base md:text-lg text-foreground/80 mt-1 italic">
            Do good deeds, save the Holy Cow
          </p>
        </motion.div>
      </div>

      {/* CTA */}
      <motion.div
        className="text-center py-10 px-4 space-y-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
      >
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-3xl">🕉️</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight">
          Gau Mata Ke Seva Ke Liye
        </h2>
        <p className="font-body text-muted-foreground max-w-xl mx-auto text-base md:text-lg leading-relaxed">
          Your donation supports the care, shelter, and nourishment of sacred
          cows. Every rupee is a step toward dharma and compassion.
        </p>
        <Button
          size="lg"
          onClick={scrollToDonate}
          data-ocid="hero.donate_primary_button"
          className="mt-4 gap-2 shadow-devotional font-display text-lg px-8 py-6"
        >
          <Heart className="w-5 h-5" />
          Donate Now
        </Button>
      </motion.div>

      {/* Decorative bottom border */}
      <div className="h-1 bg-saffron-gradient w-full opacity-60" />
    </section>
  );
}
