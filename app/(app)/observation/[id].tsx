import { useLocalSearchParams, router } from "expo-router";
import { View } from "react-native";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Loading } from "@/components/ui/Loading";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import {
  useDeleteObservation,
  useObservation,
} from "@/hooks/use-observations";

export default function ObservationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading, isError } = useObservation(id);
  const deleteObservation = useDeleteObservation();

  if (isLoading) return <Loading />;

  if (isError || !data) {
    return (
      <Screen>
        <Text>Observation not found.</Text>
      </Screen>
    );
  }

  const handleDelete = async () => {
    await deleteObservation.mutateAsync(data.id);
    router.back();
  };

  return (
    <Screen className="pt-2">
      <Text variant="title" className="mb-4">
        {data.species_name ?? "Unnamed observation"}
      </Text>
      <Card className="mb-4 gap-2">
        <Text muted>
          Observed {new Date(data.observed_at).toLocaleString()}
        </Text>
        <Text>
          {data.latitude.toFixed(5)}, {data.longitude.toFixed(5)}
        </Text>
        {data.notes ? <Text>{data.notes}</Text> : null}
      </Card>
      <View className="gap-3">
        <Button
          title="Delete"
          variant="destructive"
          loading={deleteObservation.isPending}
          onPress={() => void handleDelete()}
        />
      </View>
    </Screen>
  );
}
