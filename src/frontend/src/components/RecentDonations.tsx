import { Skeleton } from "@/components/ui/skeleton";
import {
  type DonationRecord,
  getDisplayMessage,
  getDisplayName,
  getRelativeTime,
  useGetDonations,
} from "@/hooks/useDonations";
import { Heart } from "lucide-react";
import { motion } from "motion/react";

export default function RecentDonations() {
  const { data, isLoading, isError } = useGetDonations();
  const donations: DonationRecord[] = data ?? [];

  return (
    <div className="max-w-3xl mx-auto px-4">
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-2xl">🌺</span>
          <h2 className="font-display text-3xl font-bold text-foreground">
            Recent Donations
          </h2>
          <span className="text-2xl">🌺</span>
        </div>
        <p className="font-body text-muted-foreground text-base">
          Blessed donors who have contributed to Gau Mata's care
        </p>
      </motion.div>

      {/* Loading state */}
      {isLoading && (
        <div className="space-y-3" data-ocid="donations.loading_state">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-start gap-4 bg-card rounded-xl p-4 border border-border"
            >
              <Skeleton className="w-10 h-10 rounded-full shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-3 w-2/3" />
              </div>
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
          ))}
        </div>
      )}

      {/* Error state */}
      {isError && (
        <div
          className="text-center py-10 text-muted-foreground font-body"
          data-ocid="donations.error_state"
        >
          <p>Unable to load donations. Please try again later.</p>
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !isError && (!donations || donations.length === 0) && (
        <motion.div
          className="text-center py-14 space-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          data-ocid="donations.empty_state"
        >
          <span className="text-5xl">🐄</span>
          <p className="font-display text-xl text-foreground font-semibold">
            Be the First to Donate
          </p>
          <p className="font-body text-muted-foreground max-w-sm mx-auto">
            No donations yet. Your contribution will be the first step toward
            Gau Mata's seva. 🙏
          </p>
        </motion.div>
      )}

      {/* Donations list */}
      {!isLoading && donations && donations.length > 0 && (
        <div className="space-y-3" data-ocid="donations.list">
          {donations.map((donation, i) => {
            const displayName = getDisplayName(donation.name);
            const displayMessage = getDisplayMessage(donation.message);
            const relativeTime = getRelativeTime(donation.timestamp);
            const initials =
              displayName === "Anonymous"
                ? "🙏"
                : displayName.substring(0, 2).toUpperCase();

            return (
              <motion.div
                key={String(donation.id)}
                data-ocid={`donations.item.${i + 1}`}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.07, 0.4) }}
                className="flex items-start gap-4 bg-card rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-devotional transition-smooth"
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 font-display text-sm font-bold text-primary">
                  {displayName === "Anonymous" ? "🙏" : initials}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display font-semibold text-foreground text-sm truncate">
                      {displayName}
                    </span>
                    <span className="font-body text-xs text-muted-foreground">
                      {relativeTime}
                    </span>
                  </div>
                  {displayMessage && (
                    <p className="font-body text-sm text-muted-foreground mt-0.5 line-clamp-2 italic">
                      "{displayMessage}"
                    </p>
                  )}
                </div>

                {/* Amount badge */}
                <div className="flex items-center gap-1 bg-primary/10 border border-primary/20 rounded-full px-3 py-1 shrink-0">
                  <Heart className="w-3 h-3 text-primary" />
                  <span className="font-display font-bold text-primary text-sm">
                    ₹{Number(donation.amount).toLocaleString("en-IN")}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
