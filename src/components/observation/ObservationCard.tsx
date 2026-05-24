import { Pressable, View } from "react-native";
import { Link } from "expo-router";
import type { Observation } from "@/types/database";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Text";

type Props = {
  observation: Observation;
};

export function ObservationCard({ observation }: Props) {
  const title = observation.species_name?.trim() || "Unnamed observation";
  const date = new Date(observation.observed_at).toLocaleDateString();

  return (
    <Link href={`/(app)/observation/${observation.id}`} asChild>
      <Pressable>
        <Card className="mb-3">
          <Text variant="subtitle">{title}</Text>
          <Text muted className="mt-1">
            {date} · {observation.latitude.toFixed(4)},{" "}
            {observation.longitude.toFixed(4)}
          </Text>
          {observation.notes ? (
            <Text muted className="mt-2" numberOfLines={2}>
              {observation.notes}
            </Text>
          ) : null}
          {observation.id.startsWith("local-") ? (
            <View className="mt-2 self-start rounded-full bg-amber-100 px-2 py-1 dark:bg-amber-900">
              <Text variant="caption">Pending sync</Text>
            </View>
          ) : null}
        </Card>
      </Pressable>
    </Link>
  );
}
