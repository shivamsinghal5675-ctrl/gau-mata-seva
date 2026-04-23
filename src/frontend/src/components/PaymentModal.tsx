import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitDonation } from "@/hooks/useDonations";
import { CheckCircle, Loader2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface Props {
  amount: number;
  onClose: () => void;
}

export default function PaymentModal({ amount, onClose }: Props) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { mutateAsync, isPending } = useSubmitDonation();

  const handleSubmit = async () => {
    try {
      await mutateAsync({ name, amount, message });
      toast.success("Dhanyavad! Gau Mata bless you 🙏", {
        description: `Your donation of ₹${amount.toLocaleString("en-IN")} has been received.`,
        duration: 5000,
      });
      onClose();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        data-ocid="payment.dialog"
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

        {/* Modal */}
        <motion.div
          className="relative bg-card rounded-2xl shadow-devotional w-full max-w-md overflow-hidden"
          initial={{ opacity: 0, scale: 0.93, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 16 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          {/* Top gradient bar */}
          <div className="h-1.5 bg-saffron-gradient w-full" />

          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-5 pb-2">
            <div>
              <h2 className="font-display text-xl font-bold text-foreground">
                🐄 Gau Seva Donation
              </h2>
              <p className="font-body text-muted-foreground text-sm">
                Donating{" "}
                <span className="font-bold text-primary text-base">
                  ₹{amount.toLocaleString("en-IN")}
                </span>{" "}
                via UPI
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              data-ocid="payment.close_button"
              className="rounded-full p-2 hover:bg-muted transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          <div className="px-6 pb-6 space-y-5">
            {/* Amount badge */}
            <div className="text-center py-3 rounded-xl bg-primary/10 border border-primary/20">
              <p className="font-body text-sm text-muted-foreground mb-1">
                Selected Amount
              </p>
              <p className="font-display text-4xl font-extrabold text-primary">
                ₹{amount.toLocaleString("en-IN")}
              </p>
            </div>

            {/* QR code */}
            <div className="text-center space-y-2">
              <p className="font-body text-sm text-muted-foreground">
                Scan this QR code to donate{" "}
                <span className="font-semibold text-primary">
                  ₹{amount.toLocaleString("en-IN")}
                </span>{" "}
                via UPI
              </p>
              <div className="flex justify-center">
                <div className="rounded-xl overflow-hidden border-2 border-accent shadow-gold p-2 bg-card inline-block">
                  <img
                    src="/assets/upi-qr.jpg"
                    alt={`UPI QR code for donating ₹${amount}`}
                    className="w-48 h-48 object-contain"
                  />
                </div>
              </div>
              <p className="font-body text-xs text-muted-foreground italic">
                🙏 After payment, fill details below and confirm
              </p>
            </div>

            {/* Optional fields */}
            <div className="space-y-3">
              <div className="space-y-1">
                <Label
                  htmlFor="donor-name"
                  className="font-body text-sm text-foreground"
                >
                  Your Name{" "}
                  <span className="text-muted-foreground font-normal">
                    (optional)
                  </span>
                </Label>
                <Input
                  id="donor-name"
                  data-ocid="payment.name_input"
                  placeholder="e.g. Ram Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="font-body"
                />
              </div>
              <div className="space-y-1">
                <Label
                  htmlFor="donor-message"
                  className="font-body text-sm text-foreground"
                >
                  Message{" "}
                  <span className="text-muted-foreground font-normal">
                    (optional)
                  </span>
                </Label>
                <Textarea
                  id="donor-message"
                  data-ocid="payment.message_textarea"
                  placeholder="Share a blessing or thought for Gau Mata..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={2}
                  className="font-body resize-none"
                />
              </div>
            </div>

            {/* Submit */}
            <Button
              onClick={handleSubmit}
              disabled={isPending}
              data-ocid="payment.confirm_button"
              className="w-full gap-2 shadow-devotional font-display text-base py-5"
              size="lg"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Recording donation...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Confirm Donation
                </>
              )}
            </Button>

            <button
              type="button"
              onClick={onClose}
              data-ocid="payment.cancel_button"
              className="w-full text-center font-body text-sm text-muted-foreground hover:text-foreground transition-smooth"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
