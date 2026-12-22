export type ClusterablePin = {
  id: string;
  x: number;
  y: number;
};

export type PinCluster = {
  id: string;
  x: number;
  y: number;
  memberIds: string[];
};

export function clusterRadiusForZoom(zoom: number): number {
  if (zoom >= 15) {
    return 0;
  }
  if (zoom >= 13) {
    return 18;
  }
  return 34;
}

export function clusterProjectedPins(
  pins: ClusterablePin[],
  radius: number,
): PinCluster[] {
  if (radius <= 0) {
    return pins.map((pin) => ({
      id: pin.id,
      x: pin.x,
      y: pin.y,
      memberIds: [pin.id],
    }));
  }
  const unused = new Set(pins.map((pin) => pin.id));
  const clusters: PinCluster[] = [];

  for (const pin of pins) {
    if (!unused.has(pin.id)) {
      continue;
    }

    const members = [pin];
    unused.delete(pin.id);
    let grew = true;

    while (grew) {
      grew = false;
      const centreX =
        members.reduce((sum, member) => sum + member.x, 0) / members.length;
      const centreY =
        members.reduce((sum, member) => sum + member.y, 0) / members.length;

      for (const candidate of pins) {
        if (!unused.has(candidate.id)) {
          continue;
        }
        const dx = candidate.x - centreX;
        const dy = candidate.y - centreY;
        if (dx * dx + dy * dy <= radius * radius) {
          members.push(candidate);
          unused.delete(candidate.id);
          grew = true;
        }
      }
    }

    clusters.push({
      id:
        members.length === 1
          ? members[0]!.id
          : `cluster:${members
              .map((member) => member.id)
              .sort()
              .join(",")}`,
      x: members.reduce((sum, member) => sum + member.x, 0) / members.length,
      y: members.reduce((sum, member) => sum + member.y, 0) / members.length,
      memberIds: members.map((member) => member.id),
    });
  }

  return clusters;
}
