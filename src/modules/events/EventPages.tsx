import type { EventRecord } from "../../config/event-schema.ts";
import { eventDayKey, formatEventTime } from "./format-event-time.ts";

type EventListProps = {
  events: EventRecord[];
  timeZone: string;
  selectedDay: string;
  onDayChange: (day: string) => void;
  onNavigate: (path: string) => void;
};

type EventDetailProps = {
  event: EventRecord;
  timeZone: string;
  onNavigate: (path: string) => void;
};

function statusLabel(status: EventRecord["status"]): string {
  return status.replace("-", " ");
}

export function EventList({
  events,
  timeZone,
  selectedDay,
  onDayChange,
  onNavigate,
}: EventListProps) {
  const days = [...new Set(events.map((event) => eventDayKey(event.start, timeZone)))].sort();
  const visible = events.filter((event) => {
    if (event.status === "archived") {
      return false;
    }
    if (!selectedDay) {
      return true;
    }
    return eventDayKey(event.start, timeZone) === selectedDay;
  });

  return (
    <section className="card" aria-labelledby="events-heading">
      <h2 id="events-heading">Events</h2>
      <p>Times are shown in {timeZone}.</p>
      {days.length > 0 ? (
        <p>
          <label htmlFor="event-day">Filter by day</label>
          <select
            id="event-day"
            value={selectedDay}
            onChange={(change) => {
              onDayChange(change.target.value);
            }}
          >
            <option value="">All days</option>
            {days.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
        </p>
      ) : null}
      {visible.length === 0 ? (
        <p>No events match the current filter.</p>
      ) : (
        <ul className="plain-list">
          {visible.map((event) => (
            <li key={event.id}>
              <a
                href={`/events/${event.id}`}
                onClick={(click) => {
                  click.preventDefault();
                  onNavigate(`/events/${event.id}`);
                }}
              >
                {event.name}
              </a>
              <p className="muted">
                {formatEventTime(event.start, event.timeZone ?? timeZone)} ·{" "}
                {statusLabel(event.status)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function EventDetail({ event, timeZone, onNavigate }: EventDetailProps) {
  const zone = event.timeZone ?? timeZone;
  return (
    <article className="card">
      <p>
        <a
          href="/events"
          onClick={(click) => {
            click.preventDefault();
            onNavigate("/events");
          }}
        >
          Back to events
        </a>
      </p>
      <h2>{event.name}</h2>
      {event.contentStatus === "fictional" ||
      event.contentStatus === "illustrative" ? (
        <p className="banner" role="status">
          This event is {event.contentStatus}. It is not a real client event.
        </p>
      ) : null}
      {event.status !== "scheduled" ? (
        <p className="banner" role="status">
          Event status: {statusLabel(event.status)}.
        </p>
      ) : null}
      <p>{event.description}</p>
      <dl className="detail-list">
        <div>
          <dt>Starts</dt>
          <dd>
            {formatEventTime(event.start, zone)} ({zone})
          </dd>
        </div>
        <div>
          <dt>Ends</dt>
          <dd>
            {formatEventTime(event.end, zone)} ({zone})
          </dd>
        </div>
        <div>
          <dt>Attendance</dt>
          <dd>{event.attendance}</dd>
        </div>
      </dl>
      {event.ticketUrl ? (
        <p>
          <a href={event.ticketUrl} rel="noopener noreferrer">
            External ticket link
          </a>
        </p>
      ) : null}
    </article>
  );
}
