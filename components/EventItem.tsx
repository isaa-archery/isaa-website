import type { ISAAEvent } from "@/types";
import { ExternalIcon } from "@/components/Icons";
import { ContentField } from "@/components/Placeholder";
import { dateBlock, dateTimeAttr, externalHost, formatDate } from "@/lib/events";

// Date block · title · venue · description · entry deadline · external link.
// No registration of any kind is built - the entry link goes wherever ISAA already uses.

export function EventItem({ event, past = false, compact = false }: { event: ISAAEvent; past?: boolean; compact?: boolean }) {
  const d = dateBlock(event);
  return (
    <li
      id={event.id}
      className={`grid grid-cols-[88px_1fr] items-start gap-4 rounded-lg border-[1.5px] p-4 sm:grid-cols-[104px_1fr] sm:gap-6 sm:p-5 ${
        past ? "border-transparent bg-green-tint" : "border-line bg-surface"
      }`}
    >
      <time
        dateTime={dateTimeAttr(event)}
        className={`flex flex-col rounded-md px-3 py-2.5 text-ink ${past ? "bg-white/70" : "bg-lime"}`}
      >
        <span className={`whitespace-nowrap font-display font-extrabold leading-none tracking-[-0.02em] ${d.range ? "text-[22px] sm:text-[26px]" : "text-[28px] sm:text-[32px]"}`}>
          {d.day}
        </span>
        <span className="mt-1 whitespace-nowrap font-display text-[15px] font-bold leading-tight">{d.month}</span>
        <span className="text-[13px] leading-tight text-ink-muted">{d.year}</span>
      </time>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 className={`text-[22px] leading-tight ${past ? "text-ink-muted" : "text-ink"}`}>{event.title}</h3>
        </div>
        <p className="mt-1 text-[15px] text-ink-muted">{event.venue}</p>

        {!compact ? (
          <>
            <ContentField value={event.description} placeholderClassName="mt-3">
              {(f) => <p className="mt-3 text-[15px] leading-relaxed">{f.value}</p>}
            </ContentField>

            {!past && event.entryDeadline ? (
              <p className="mt-3 text-[15px]">
                <span className="font-medium">Entries close</span>{" "}
                <time dateTime={event.entryDeadline}>{formatDate(event.entryDeadline)}</time>
              </p>
            ) : null}

            {!past && event.entryUrl ? (
              <a
                href={event.entryUrl}
                className="link-body mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                Entry and details
                <span className="sr-only"> (opens on {externalHost(event.entryUrl)})</span>
                <ExternalIcon />
              </a>
            ) : null}

            {past && event.resultsUrl ? (
              <a
                href={event.resultsUrl}
                className="link-body mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                Results
                <span className="sr-only"> (opens on {externalHost(event.resultsUrl)})</span>
                <ExternalIcon />
              </a>
            ) : null}
          </>
        ) : null}
      </div>
    </li>
  );
}
