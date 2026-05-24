import { Link } from "expo-router";
import { FlatList, View } from "react-native";
import { ObservationCard } from "@/components/observation/ObservationCard";
import { Button } from "@/components/ui/Button";
import { Loading } from "@/components/ui/Loading";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { useObservations } from "@/hooks/use-observations";
import { useOfflineStore } from "@/stores/offline-store";

export default function ObservationsScreen() {
  const { data, isLoading, isError, refetch, isRefetching } = useObservations();
  const pendingCount = useOfflineStore((s) => s.pendingCount);
  const isOnline = useOfflineStore((s) => s.isOnline);

  if (isLoading) return <Loading />;

  return (
    <Screen className="pt-2">
      {!isOnline ? (
        <View className="mb-3 rounded-xl bg-amber-100 px-3 py-2 dark:bg-amber-900">
          <Text variant="caption">
            Offline — changes will sync when you reconnect
            {pendingCount > 0 ? ` (${pendingCount} pending)` : ""}
          </Text>
        </View>
      ) : null}

      <View className="mb-4 flex-row items-center justify-between">
        <Text variant="title">Your sightings</Text>
        <Link href="/(app)/observation/new" asChild>
          <Button title="Add" className="min-h-10 px-4" />
        </Link>
      </View>

      {isError ? (
        <View className="gap-3">
          <Text>Could not load observations.</Text>
          <Button title="Retry" onPress={() => void refetch()} />
        </View>
      ) : (
        <FlatList
          data={data ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ObservationCard observation={item} />}
          refreshing={isRefetching}
          onRefresh={() => void refetch()}
          ListEmptyComponent={
            <Text muted className="mt-8 text-center">
              No observations yet. Tap Add to record your first plant sighting.
            </Text>
          }
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </Screen>
  );
}
