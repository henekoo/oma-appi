import { View } from "react-native";
import { MapAttribution, ObservationMap } from "@/components/map/ObservationMap";
import { hasMapboxToken } from "@/constants/map";
import { Loading } from "@/components/ui/Loading";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { useObservations } from "@/hooks/use-observations";

export default function MapScreen() {
  const { data, isLoading } = useObservations();

  if (isLoading) return <Loading />;

  return (
    <Screen className="pb-4 pt-2">
      <Text variant="title" className="mb-3">
        Observation map
      </Text>
      <View className="flex-1">
        <ObservationMap observations={data ?? []} />
        <MapAttribution usingMapbox={hasMapboxToken()} />
      </View>
    </Screen>
  );
}
