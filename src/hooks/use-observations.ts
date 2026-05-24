import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { enqueueMutation } from "@/lib/offline-queue";
import { supabase } from "@/lib/supabase";
import type { Observation, ObservationInsert } from "@/types/database";
import { useAuthStore } from "@/stores/auth-store";
import { useOfflineStore } from "@/stores/offline-store";

export const observationKeys = {
  all: ["observations"] as const,
  detail: (id: string) => ["observations", id] as const,
};

async function fetchObservations(): Promise<Observation[]> {
  const { data, error } = await supabase
    .from("observations")
    .select("*")
    .order("observed_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export function useObservations() {
  return useQuery({
    queryKey: observationKeys.all,
    queryFn: fetchObservations,
  });
}

export function useObservation(id: string) {
  return useQuery({
    queryKey: observationKeys.detail(id),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("observations")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: Boolean(id),
  });
}

export function useCreateObservation() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((s) => s.user?.id);
  const isOnline = useOfflineStore((s) => s.isOnline);

  return useMutation({
    mutationFn: async (
      input: Omit<ObservationInsert, "user_id">,
    ): Promise<Observation> => {
      if (!userId) throw new Error("Not authenticated");

      if (!isOnline) {
        const tempId = `local-${Date.now()}`;
        await enqueueMutation({
          id: tempId,
          type: "create",
          payload: { ...input, user_id: userId },
          createdAt: new Date().toISOString(),
        });
        return {
          id: tempId,
          user_id: userId,
          species_name: input.species_name ?? null,
          notes: input.notes ?? null,
          latitude: input.latitude,
          longitude: input.longitude,
          image_url: input.image_url ?? null,
          observed_at: input.observed_at ?? new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
      }

      const { data, error } = await supabase
        .from("observations")
        .insert({ ...input, user_id: userId })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: observationKeys.all });
    },
  });
}

export function useDeleteObservation() {
  const queryClient = useQueryClient();
  const isOnline = useOfflineStore((s) => s.isOnline);

  return useMutation({
    mutationFn: async (id: string) => {
      if (!isOnline) {
        await enqueueMutation({
          id: `delete-${id}`,
          type: "delete",
          payload: { id },
          createdAt: new Date().toISOString(),
        });
        return;
      }

      const { error } = await supabase.from("observations").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: observationKeys.all });
    },
  });
}
