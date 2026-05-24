import { create } from "zustand";
import type { OfflineMutation } from "@/lib/offline-queue";

type OfflineState = {
  isOnline: boolean;
  pendingCount: number;
  queue: OfflineMutation[];
  setOnline: (value: boolean) => void;
  setQueue: (queue: OfflineMutation[]) => void;
};

export const useOfflineStore = create<OfflineState>((set) => ({
  isOnline: true,
  pendingCount: 0,
  queue: [],
  setOnline: (isOnline) => set({ isOnline }),
  setQueue: (queue) => set({ queue, pendingCount: queue.length }),
}));
