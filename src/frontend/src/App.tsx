import DonationAmounts from "@/components/DonationAmounts";
import HeroSection from "@/components/HeroSection";
import PaymentModal from "@/components/PaymentModal";
import RecentDonations from "@/components/RecentDonations";
import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";

export default function App() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-center gap-3">
          <span className="text-2xl">🐄</span>
          <h1 className="font-display text-xl font-bold text-primary tracking-wide text-center">
            Gau Mata Ke Seva Ke Liye
          </h1>
          <span className="text-2xl">🐄</span>
        </div>
      </header>

      {/* Main content */}
      <main>
        <HeroSection />

        <section id="donate" className="bg-muted/40 py-16">
          <DonationAmounts onSelectAmount={setSelectedAmount} />
        </section>

        <section className="bg-background py-16">
          <RecentDonations />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-2">
          <p className="text-muted-foreground text-sm font-body">
            🙏 हर दान पुण्य का काम है — Every donation is a sacred deed 🙏
          </p>
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {/* Payment modal */}
      {selectedAmount !== null && (
        <PaymentModal
          amount={selectedAmount}
          onClose={() => setSelectedAmount(null)}
        />
      )}

      <Toaster richColors position="top-center" />
    </div>
  );
}
