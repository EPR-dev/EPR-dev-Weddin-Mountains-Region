const stableId = /^[a-z][a-z0-9-]{1,63}$/;

export function placeQrPath(id: string): string {
  return `/places/${id}`;
}

export function trailQrPath(id: string): string {
  return `/trails/${id}`;
}

export function eventQrPath(id: string): string {
  return `/events/${id}`;
}

export function passportStampPath(slug: string): string {
  return `/passport/stamps/${slug}`;
}

export function withCampaign(path: string, campaign: string | undefined): string {
  if (!campaign) {
    return path;
  }
  if (!stableId.test(campaign)) {
    throw new Error("Campaign tracking values must be human-readable stable IDs.");
  }
  return `${path}?campaign=${campaign}`;
}

export function assertPublicQrTarget(value: string): void {
  if (/secret|token|password|api[_-]?key/i.test(value)) {
    throw new Error("QR links must not contain secrets.");
  }
}
