import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import * as Location from "expo-location";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { useCreateObservation } from "@/hooks/use-observations";

export default function NewObservationScreen() {
  const createObservation = useCreateObservation();
  const [speciesName, setSpeciesName] = useState("");
  const [notes, setNotes] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const captureLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setError("Location permission is required.");
      return;
    }
    const position = await Location.getCurrentPositionAsync({});
    setLatitude(position.coords.latitude);
    setLongitude(position.coords.longitude);
    setError(null);
  };

  const handleSave = async () => {
    if (latitude == null || longitude == null) {
      setError("Capture your location before saving.");
      return;
    }

    setError(null);
    try {
      await createObservation.mutateAsync({
        species_name: speciesName.trim() || null,
        notes: notes.trim() || null,
        latitude,
        longitude,
      });
      router.back();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save");
    }
  };

  return (
    <Screen>
      <ScrollView className="flex-1" contentContainerClassName="gap-4 pb-8 pt-2">
        <Text variant="title">New observation</Text>
        <Input
          label="Species name"
          value={speciesName}
          onChangeText={setSpeciesName}
          placeholder="e.g. Betula pendula"
        />
        <Input
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Habitat, health, count…"
          multiline
          className="min-h-24 py-3"
        />
        <Button title="Use current location" variant="secondary" onPress={() => void captureLocation()} />
        {latitude != null && longitude != null ? (
          <Text muted>
            Location: {latitude.toFixed(5)}, {longitude.toFixed(5)}
          </Text>
        ) : null}
        {error ? <Text style={{ color: "#dc2626" }}>{error}</Text> : null}
        <Button
          title="Save observation"
          loading={createObservation.isPending}
          onPress={() => void handleSave()}
        />
      </ScrollView>
    </Screen>
  );
}
