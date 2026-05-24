import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ObservationInsert } from "@/types/database";

const QUEUE_KEY = "plant-observe:offline-mutations";

export type OfflineMutation =
  | { id: string; type: "create"; payload: ObservationInsert; createdAt: string }
  | {
      id: string;
      type: "delete";
      payload: { id: string };
      createdAt: string;
    };

export async function loadOfflineQueue(): Promise<OfflineMutation[]> {
  const raw = await AsyncStorage.getItem(QUEUE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as OfflineMutation[];
  } catch {
    return [];
  }
}

export async function saveOfflineQueue(
  queue: OfflineMutation[],
): Promise<void> {
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export async function enqueueMutation(
  mutation: OfflineMutation,
): Promise<void> {
  const queue = await loadOfflineQueue();
  queue.push(mutation);
  await saveOfflineQueue(queue);
}

export async function clearOfflineQueue(): Promise<void> {
  await AsyncStorage.removeItem(QUEUE_KEY);
}
