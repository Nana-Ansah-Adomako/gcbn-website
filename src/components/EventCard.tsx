import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { EventItem } from '../data/gcbnData';

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', opts);

export function EventCard({ event, past }: { event: EventItem; past: boolean }) {
  const d = new Date(`${event.date}T00:00:00`);
  const range = event.endDate
    ? `${fmt(event.date, { day: 'numeric', month: 'short' })} – ${fmt(event.endDate, { day: 'numeric', month: 'short', year: 'numeric' })}`
    : fmt(event.date, { day: 'numeric', month: 'long', year: 'numeric' });
  const link = past ? event.reportUrl : event.registerUrl;
  const linkLabel = past ? 'Read recap' : 'Register';

  return (
    <article className="flex gap-5 rounded-2xl border border-[#D1D5DB] bg-white p-5 sm:p-6">
      <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F3F4F6]" aria-hidden="true">
        <span className="font-mono text-[11px] font-semibold uppercase text-[#7B1626]">
          {d.toLocaleDateString('en-GB', { month: 'short' })}
        </span>
        <span className="font-display text-xl font-bold leading-none text-[#111827]">{d.getDate()}</span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#4B5563]">
          <span className="font-semibold text-[#7B1626]">{event.type}</span>
          <span aria-hidden="true">·</span>
          <span>{event.mode}</span>
        </div>
        <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-[#111827]">{event.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{event.summary}</p>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#6B7280]">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{range}{event.time ? ` · ${event.time}` : ''}</span>
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{event.location}</span>
        </div>

        {link && (
          <a href={link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7B1626] hover:text-[#5E101C]">
            <span>{linkLabel}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  );
}
