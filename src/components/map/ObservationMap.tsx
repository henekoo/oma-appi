import { useMemo } from "react";
import { Platform, StyleSheet, View } from "react-native";
import MapView, { Marker, UrlTile, type Region } from "react-native-maps";
import type { Observation } from "@/types/database";
import {
  CARTO_VOYAGER_TILE_URL,
  getMapboxTileUrl,
  hasMapboxToken,
} from "@/constants/map";
import { Text } from "@/components/ui/Text";
import { useThemeColors } from "@/hooks/use-theme";

const mapboxToken = process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN?.trim() ?? "";

type Props = {
  observations: Observation[];
  initialRegion?: Region;
};

const DEFAULT_REGION: Region = {
  latitude: 60.1699,
  longitude: 24.9384,
  latitudeDelta: 0.4,
  longitudeDelta: 0.4,
};

export function ObservationMap({ observations, initialRegion }: Props) {
  const colors = useThemeColors();
  const usingMapbox = hasMapboxToken();

  const tileUrl = useMemo(() => {
    if (usingMapbox && mapboxToken) {
      return getMapboxTileUrl(mapboxToken, "outdoors");
    }
    return CARTO_VOYAGER_TILE_URL;
  }, [usingMapbox]);

  const region = useMemo(() => {
    if (initialRegion) return initialRegion;
    if (observations.length === 0) return DEFAULT_REGION;
    const first = observations[0];
    return {
      latitude: first.latitude,
      longitude: first.longitude,
      latitudeDelta: 0.15,
      longitudeDelta: 0.15,
    };
  }, [initialRegion, observations]);

  if (Platform.OS === "web") {
    return (
      <View
        className="flex-1 items-center justify-center rounded-2xl border border-dashed p-6"
        style={{ borderColor: colors.cardBorder }}
      >
        <Text variant="subtitle">Map on web</Text>
        <Text muted className="mt-2 text-center">
          Use iOS or Android for the full map experience.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 overflow-hidden rounded-2xl">
      <MapView
        style={StyleSheet.absoluteFill}
        initialRegion={region}
        showsUserLocation
        mapType="none"
      >
        <UrlTile urlTemplate={tileUrl} maximumZ={19} flipY={false} />
        {observations.map((obs) => (
          <Marker
            key={obs.id}
            coordinate={{
              latitude: obs.latitude,
              longitude: obs.longitude,
            }}
            title={obs.species_name ?? "Observation"}
            description={obs.notes ?? undefined}
          />
        ))}
      </MapView>
    </View>
  );
}

export function MapAttribution({ usingMapbox }: { usingMapbox: boolean }) {
  return (
    <Text variant="caption" muted className="mt-2 text-center">
      {usingMapbox
        ? "Map tiles © Mapbox © OpenStreetMap"
        : "Map tiles © CARTO © OpenStreetMap — add a Mapbox token in Profile for outdoors style"}
    </Text>
  );
}
