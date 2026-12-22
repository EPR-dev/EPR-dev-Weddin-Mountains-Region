export type MapCamera = {
  latitude: number;
  longitude: number;
  zoom: number;
};

export type PixelPoint = {
  x: number;
  y: number;
};

const TILE_SIZE = 256;

function latToMercatorY(latitude: number): number {
  const clamped = Math.min(Math.max(latitude, -85.05112878), 85.05112878);
  const sin = Math.sin((clamped * Math.PI) / 180);
  return 0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI);
}

function mercatorYToLat(mercatorY: number): number {
  const n = Math.PI - 2 * Math.PI * mercatorY;
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}

export function projectToPixel(
  latitude: number,
  longitude: number,
  camera: MapCamera,
  width: number,
  height: number,
): PixelPoint {
  const scale = TILE_SIZE * 2 ** camera.zoom;
  const x = ((longitude + 180) / 360) * scale;
  const y = latToMercatorY(latitude) * scale;
  const centreX = ((camera.longitude + 180) / 360) * scale;
  const centreY = latToMercatorY(camera.latitude) * scale;
  return {
    x: width / 2 + (x - centreX),
    y: height / 2 + (y - centreY),
  };
}

export function pixelToLatLng(
  x: number,
  y: number,
  camera: MapCamera,
  width: number,
  height: number,
): { latitude: number; longitude: number } {
  const scale = TILE_SIZE * 2 ** camera.zoom;
  const centreX = ((camera.longitude + 180) / 360) * scale;
  const centreY = latToMercatorY(camera.latitude) * scale;
  const worldX = centreX + (x - width / 2);
  const worldY = centreY + (y - height / 2);
  return {
    longitude: (worldX / scale) * 360 - 180,
    latitude: mercatorYToLat(worldY / scale),
  };
}

export function isOnScreen(point: PixelPoint, width: number, height: number): boolean {
  return point.x >= -16 && point.y >= -16 && point.x <= width + 16 && point.y <= height + 16;
}
