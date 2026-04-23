import { motion } from "motion/react";

const AMOUNTS = [5, 10, 50, 100, 500, 1000, 5000];

const AMOUNT_LABELS: Record<number, string> = {
  5: "Prasad",
  10: "Blessings",
  50: "Puja",
  100: "Seva",
  500: "Dhyan",
  1000: "Samarpan",
  5000: "Mahadan",
};

interface Props {
  onSelectAmount: (amount: number) => void;
}

export default function DonationAmounts({ onSelectAmount }: Props) {
  return (
    <div className="max-w-4xl mx-auto px-4">
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-2xl">🪔</span>
          <h2 className="font-display text-3xl font-bold text-foreground">
            Choose Your Donation
          </h2>
          <span className="text-2xl">🪔</span>
        </div>
        <p className="font-body text-muted-foreground text-base max-w-md mx-auto">
          Select an amount below — each contributes to the care of Gau Mata
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {AMOUNTS.map((amount, i) => (
          <motion.button
            key={amount}
            data-ocid={`donation.amount.${i + 1}`}
            onClick={() => onSelectAmount(amount)}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group relative bg-card border-2 border-border rounded-xl p-5 text-center cursor-pointer transition-smooth hover:border-primary hover:shadow-devotional focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {/* Top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl bg-saffron-gradient opacity-0 group-hover:opacity-100 transition-smooth" />

            <p className="font-body text-xs uppercase tracking-widest text-muted-foreground mb-1">
              {AMOUNT_LABELS[amount]}
            </p>
            <p className="font-display text-2xl font-extrabold text-primary">
              ₹{amount.toLocaleString("en-IN")}
            </p>
            <p className="font-body text-xs text-muted-foreground mt-2 group-hover:text-primary transition-smooth">
              Tap to donate
            </p>
          </motion.button>
        ))}

        {/* Custom amount hint */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: AMOUNTS.length * 0.06 }}
          className="bg-muted/60 border-2 border-dashed border-border rounded-xl p-5 text-center flex items-center justify-center"
        >
          <p className="font-body text-xs text-muted-foreground italic leading-relaxed">
            Every donation,
            <br />
            big or small,
            <br />
            is sacred 🙏
          </p>
        </motion.div>
      </div>
    </div>
  );
}
