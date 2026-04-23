import { type Backend, createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export interface DonationRecord {
  id: bigint;
  name?: string;
  amount: bigint;
  message?: string;
  timestamp: string;
}

// Extend Backend type for actor calls not yet in generated types
type ExtendedActor = Backend & {
  getDonations: () => Promise<DonationRecord[]>;
  submitDonation: (
    name: string | null,
    amount: bigint,
    message: string | null,
  ) => Promise<bigint>;
};

export function useGetDonations() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<DonationRecord[], Error, DonationRecord[]>({
    queryKey: ["donations"],
    queryFn: async (): Promise<DonationRecord[]> => {
      if (!actor) return [];
      return (actor as ExtendedActor).getDonations();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useSubmitDonation() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      amount,
      message,
    }: {
      name: string;
      amount: number;
      message: string;
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const nameVal: string | null = name.trim() || null;
      const msgVal: string | null = message.trim() || null;
      return (actor as ExtendedActor).submitDonation(
        nameVal,
        BigInt(amount),
        msgVal,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["donations"] });
    },
  });
}

export function getDisplayName(name?: string): string {
  return name ?? "Anonymous";
}

export function getDisplayMessage(message?: string): string {
  return message ?? "";
}

export function getRelativeTime(timestamp: string): string {
  try {
    const now = Date.now();
    let ts: number;
    if (/^\d+$/.test(timestamp)) {
      ts = Number(BigInt(timestamp) / 1_000_000n);
    } else {
      ts = new Date(timestamp).getTime();
    }
    const diff = Math.floor((now - ts) / 1000);
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  } catch {
    return "recently";
  }
}
