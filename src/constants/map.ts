export const MAPBOX_STYLES = {
  outdoors: "mapbox/outdoors-v12",
  streets: "mapbox/streets-v12",
  satellite: "mapbox/satellite-streets-v12",
} as const;

export type MapboxStyleId = keyof typeof MAPBOX_STYLES;

export function getMapboxTileUrl(
  token: string,
  style: MapboxStyleId = "outdoors",
): string {
  const stylePath = MAPBOX_STYLES[style];
  return `https://api.mapbox.com/styles/v1/${stylePath}/tiles/256/{z}/{x}/{y}@2x?access_token=${token}`;
}

/** Free raster fallback when no Mapbox token is configured */
export const CARTO_VOYAGER_TILE_URL =
  "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png";

export function hasMapboxToken(): boolean {
  return Boolean(process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN?.trim());
}
