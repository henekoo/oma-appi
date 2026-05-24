import NetInfo from "@react-native-community/netinfo";
import { useEffect } from "react";
import {
  clearOfflineQueue,
  loadOfflineQueue,
} from "@/lib/offline-queue";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth-store";
import { useOfflineStore } from "@/stores/offline-store";
import { queryClient } from "@/lib/query-client";
import { observationKeys } from "@/hooks/use-observations";

async function flushOfflineQueue(userId: string) {
  const queue = await loadOfflineQueue();
  if (queue.length === 0) return;

  for (const item of queue) {
    if (item.type === "create") {
      await supabase.from("observations").insert({
        ...item.payload,
        user_id: userId,
      });
    }
    if (item.type === "delete") {
      await supabase.from("observations").delete().eq("id", item.payload.id);
    }
  }

  await clearOfflineQueue();
  await queryClient.invalidateQueries({ queryKey: observationKeys.all });
}

export function useNetworkSync() {
  const userId = useAuthStore((s) => s.user?.id);
  const setOnline = useOfflineStore((s) => s.setOnline);
  const setQueue = useOfflineStore((s) => s.setQueue);

  useEffect(() => {
    const refreshQueue = async () => {
      const queue = await loadOfflineQueue();
      setQueue(queue);
    };
    void refreshQueue();

    const unsubscribe = NetInfo.addEventListener((state) => {
      const online = Boolean(state.isConnected && state.isInternetReachable !== false);
      setOnline(online);

      if (online && userId) {
        void flushOfflineQueue(userId).then(refreshQueue);
      }
    });

    return () => unsubscribe();
  }, [setOnline, setQueue, userId]);
}
