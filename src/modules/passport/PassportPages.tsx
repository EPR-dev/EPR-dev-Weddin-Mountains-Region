import { useState } from "react";
import type { PassportCollection } from "../../config/passport-schema.ts";
import { todayInTimeZone } from "../events/format-event-time.ts";
import { passportStampPath } from "../qr/paths.ts";
import type { PassportProgress } from "./passport-store.ts";

type PassportHomeProps = {
  passport: PassportCollection;
  progress: PassportProgress;
  timeZone: string;
  gpsEnabled: boolean;
  onNavigate: (path: string) => void;
  onReset: () => void;
  onExport: () => void;
  onImport: (raw: string) => void;
  onCollect: (campaignId: string, stampId: string) => void;
};

type StampPageProps = {
  passport: PassportCollection;
  slug: string;
  progress: PassportProgress;
  timeZone: string;
  onCollect: (campaignId: string, stampId: string) => void;
  onNavigate: (path: string) => void;
};

function campaignOpen(
  startsOn: string | undefined,
  endsOn: string | undefined,
  timeZone: string,
): boolean {
  const today = todayInTimeZone(timeZone);
  if (startsOn && today < startsOn) {
    return false;
  }
  if (endsOn && today > endsOn) {
    return false;
  }
  return true;
}

export function PassportHome({
  passport,
  progress,
  timeZone,
  gpsEnabled,
  onNavigate,
  onReset,
  onExport,
  onImport,
  onCollect,
}: PassportHomeProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [importText, setImportText] = useState("");

  return (
    <section className="card" aria-labelledby="passport-heading">
      <h2 id="passport-heading">Digital passport</h2>
      <p>
        Passport progress stays on this device. No account, email, or personal
        information is required. Clearing browser data or changing devices can
        lose this progress.
      </p>
      <p>
        GPS and static QR codes are engagement tools. They do not prove
        attendance.
      </p>
      {!gpsEnabled ? (
        <p>
          Location stamps need GPS and verified coordinates. Use a QR stamp
          where one is supplied.
        </p>
      ) : null}
      {passport.campaigns.length === 0 ? (
        <p>No passport campaigns are published for this project.</p>
      ) : (
        passport.campaigns.map((campaign) => {
          const collected = progress.campaigns[campaign.id] ?? [];
          const open = campaignOpen(campaign.startsOn, campaign.endsOn, timeZone);
          return (
            <article key={campaign.id} className="nested-card">
              <h3>{campaign.name}</h3>
              <p>{campaign.description}</p>
              {!open ? (
                <p className="banner" role="status">
                  This campaign is closed for the current date.
                </p>
              ) : null}
              <p>
                {collected.length} of {campaign.stamps.length} stamps collected.
              </p>
              {campaign.milestones?.map((milestone) => (
                <p key={milestone.id}>
                  {milestone.label}:{" "}
                  {collected.length >= milestone.requiredCount
                    ? "reached"
                    : "not yet reached"}
                </p>
              ))}
              <ul className="plain-list">
                {campaign.stamps.map((stamp) => (
                  <li key={stamp.id}>
                    {stamp.name}
                    {collected.includes(stamp.id) ? " · collected" : ""}
                    {stamp.method === "qr" && stamp.qrSlug ? (
                      <>
                        {" "}
                        <a
                          href={passportStampPath(stamp.qrSlug)}
                          onClick={(event) => {
                            event.preventDefault();
                            if (stamp.qrSlug) {
                              onNavigate(passportStampPath(stamp.qrSlug));
                            }
                          }}
                        >
                          Open stamp page
                        </a>
                      </>
                    ) : null}
                    {stamp.method === "location" ? (
                      <span className="muted">
                        {" "}
                        Location collection is unavailable without GPS and
                        verified coordinates.
                      </span>
                    ) : null}
                    {stamp.method === "manual" &&
                    campaign.allowManualStamps &&
                    open &&
                    !collected.includes(stamp.id) ? (
                      <>
                        {" "}
                        <button
                          type="button"
                          onClick={() => {
                            onCollect(campaign.id, stamp.id);
                          }}
                        >
                          Collect manual stamp
                        </button>
                      </>
                    ) : null}
                  </li>
                ))}
              </ul>
            </article>
          );
        })
      )}
      <p className="stop-actions">
        <button type="button" onClick={onExport}>
          Export progress
        </button>
        {confirmReset ? (
          <>
            <button type="button" onClick={onReset}>
              Confirm reset
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmReset(false);
              }}
            >
              Cancel reset
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => {
              setConfirmReset(true);
            }}
          >
            Reset passport
          </button>
        )}
      </p>
      <p>
        <label htmlFor="passport-import">Import progress JSON</label>
        <textarea
          id="passport-import"
          value={importText}
          onChange={(event) => {
            setImportText(event.target.value);
          }}
        />
      </p>
      <button
        type="button"
        onClick={() => {
          onImport(importText);
        }}
      >
        Import progress
      </button>
    </section>
  );
}

export function PassportStampPage({
  passport,
  slug,
  progress,
  timeZone,
  onCollect,
  onNavigate,
}: StampPageProps) {
  const match = passport.campaigns
    .flatMap((campaign) =>
      campaign.stamps.map((stamp) => ({ campaign, stamp })),
    )
    .find((item) => item.stamp.qrSlug === slug);

  if (!match) {
    return (
      <section className="card">
        <h2>Stamp not found</h2>
        <p>No passport stamp matches this address.</p>
      </section>
    );
  }

  const collected = (progress.campaigns[match.campaign.id] ?? []).includes(
    match.stamp.id,
  );
  const open = campaignOpen(
    match.campaign.startsOn,
    match.campaign.endsOn,
    timeZone,
  );

  return (
    <article className="card">
      <p>
        <a
          href="/passport"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("/passport");
          }}
        >
          Back to passport
        </a>
      </p>
      <h2>{match.stamp.name}</h2>
      <p>
        This QR stamp is an engagement tool. It does not prove attendance.
      </p>
      <p>
        Accessible alternative: open this page from the passport list or type
        the stamp address. A phone camera can also open the same link.
      </p>
      {!open ? (
        <p className="banner" role="status">
          This campaign is closed for the current date.
        </p>
      ) : collected ? (
        <p role="status">This stamp is already collected on this device.</p>
      ) : (
        <button
          type="button"
          onClick={() => {
            onCollect(match.campaign.id, match.stamp.id);
          }}
        >
          Collect stamp
        </button>
      )}
    </article>
  );
}
