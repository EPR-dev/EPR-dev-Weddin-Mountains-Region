import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import QRCode from "qrcode";
import {
  loadAndValidateProject,
  resolveProjectConfigPath,
} from "../src/config/load-project.ts";
import {
  assertPublicQrTarget,
  eventQrPath,
  passportStampPath,
  placeQrPath,
  trailQrPath,
  withCampaign,
} from "../src/modules/qr/paths.ts";

function readArg(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index === -1) {
    return undefined;
  }
  return process.argv[index + 1];
}

async function writeQr(target: string, outputBase: string, dark: string, light: string) {
  assertPublicQrTarget(target);
  await QRCode.toFile(`${outputBase}.png`, target, {
    type: "png",
    color: { dark, light },
    margin: 2,
    width: 512,
  });
  const svg = await QRCode.toString(target, {
    type: "svg",
    color: { dark, light },
    margin: 2,
  });
  writeFileSync(`${outputBase}.svg`, svg);
}

async function main(): Promise<void> {
  const outputDir = resolve(process.cwd(), readArg("--output") ?? "qr-output");
  const campaign = readArg("--campaign");
  const dark = readArg("--dark") ?? "#1C2820";
  const light = readArg("--light") ?? "#FFFFFF";
  const configPath = resolveProjectConfigPath(
    process.cwd(),
    process.env.LL_PROJECT_CONFIG,
  );
  const project = loadAndValidateProject(configPath);
  const base = project.config.project.websiteUrl.replace(/\/$/, "");

  mkdirSync(outputDir, { recursive: true });

  const targets: Array<{ name: string; path: string }> = [
    ...project.locations.locations.map((location) => ({
      name: `place-${location.id}`,
      path: placeQrPath(location.id),
    })),
    ...project.trails.trails.map((trail) => ({
      name: `trail-${trail.id}`,
      path: trailQrPath(trail.id),
    })),
    ...project.events.events.map((event) => ({
      name: `event-${event.id}`,
      path: eventQrPath(event.id),
    })),
    ...project.passport.campaigns.flatMap((campaignRecord) =>
      campaignRecord.stamps
        .filter((stamp) => stamp.qrSlug)
        .map((stamp) => ({
          name: `stamp-${stamp.qrSlug}`,
          path: passportStampPath(stamp.qrSlug ?? ""),
        })),
    ),
  ];

  for (const target of targets) {
    const url = `${base}${withCampaign(target.path, campaign)}`;
    await writeQr(url, resolve(outputDir, target.name), dark, light);
  }

  console.log(`Wrote ${targets.length} QR codes to ${outputDir}`);
}

void main();
