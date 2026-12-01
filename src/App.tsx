import { ArrowRight, ArrowUpRight, BookOpen, Building2, Mail, MapPin, Target, Telescope, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EventCard } from './components/EventCard';
import { JoinForm, TRACK_INTEREST_OPTIONS } from './components/JoinForm';
import { MediaFrame } from './components/MediaFrame';
import { ModuleModal } from './components/ModuleModal';
import { Navbar } from './components/Navbar';
import { SectionHeader } from './components/SectionHeader';
import { TeamCard } from './components/TeamCard';
import {
  ABOUT, COMMUNITY_PILLARS, EVENTS, FOCUS_TRACKS, GCBN_IMAGES, PARTNERS, SITE,
  TEAM, TEAM_GROUPS, WORKSHOP_MODULES, WorkshopModule,
} from './data/gcbnData';

const WORKSHOP_FILTERS = ['All Modules', 'Introductory Training', 'Track-Specific Training'] as const;
const today = () => new Date().toISOString().slice(0, 10);

export default function App() {
  const [filter, setFilter] = useState<(typeof WORKSHOP_FILTERS)[number]>('All Modules');
  const [selectedModule, setSelectedModule] = useState<WorkshopModule | null>(null);
  const [eventTab, setEventTab] = useState<'upcoming' | 'past'>('upcoming');
  const [goal, setGoal] = useState('Join GCBN Community');
  const [track, setTrack] = useState(TRACK_INTEREST_OPTIONS[0]);

  const modules = useMemo(
    () => (filter === 'All Modules' ? WORKSHOP_MODULES : WORKSHOP_MODULES.filter((m) => m.stage === filter)),
    [filter]
  );

  const { upcoming, past } = useMemo(() => {
    const t = today();
    const end = (e: (typeof EVENTS)[number]) => e.endDate ?? e.date;
    return {
      upcoming: EVENTS.filter((e) => end(e) >= t).sort((a, b) => a.date.localeCompare(b.date)),
      past: EVENTS.filter((e) => end(e) < t).sort((a, b) => b.date.localeCompare(a.date)),
    };
  }, []);
  const shownEvents = eventTab === 'upcoming' ? upcoming : past;

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const joinWith = (nextGoal?: string, nextTrack?: string) => {
    if (nextGoal) setGoal(nextGoal);
    if (nextTrack) {
      setTrack(
        nextTrack === 'Introductory Foundations' ? 'Introductory Foundations (R & Python)'
        : nextTrack === 'Emerging Tracks' ? 'Health Data Science & Emerging Tracks'
        : nextTrack
      );
    }
    goTo('join');
  };

  const section = 'border-t border-[#E5E7EB] py-16 lg:py-20';
  const wrap = 'mx-auto max-w-[1200px] px-6';

  return (
    <div id="top" className="min-h-screen bg-white text-[#111827]">
      <Navbar />

      <main>
        {/* HERO */}
        <section className={`${wrap} pb-12 pt-12 lg:pb-16 lg:pt-16`}>
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6 lg:py-2">
              <div>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-8 bg-[#7B1626]" />
                  <p className="text-xs font-semibold tracking-wide text-[#4B5563]">{SITE.name} · Scientific Society</p>
                </div>
                <h1 className="mt-5 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]">
                  {SITE.tagline}
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#374151]">
                  Nurturing talent, fostering cross-institutional collaboration, and driving scientific innovation across bioinformatics, computational biology, and medicinal chemistry.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                <a href="#join" className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#7B1626] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5E101C]">
                  <span>Join the network</span><ArrowRight className="h-4 w-4" />
                </a>
                <a href="#events" className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#D1D5DB] bg-[#F3F4F6] px-4 py-3 text-sm font-medium hover:border-[#181A1F] hover:bg-white">
                  <span>Upcoming events</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col lg:col-span-6">
              <div className="flex-1 overflow-hidden rounded-2xl border border-[#D1D5DB] bg-[#F3F4F6]">
                <MediaFrame src={GCBN_IMAGES.hero} alt="Computational biosciences workstation showing genomic heatmaps and protein structures" title={SITE.name} className="aspect-[4/3] w-full lg:h-full" imgClassName="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full" />
              </div>
              <p className="mt-2.5 font-mono text-[11px] text-[#6B7280]">Fig. 1 — Computational biology &amp; molecular modeling research environment</p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-[#D1D5DB] rounded-xl border border-[#D1D5DB] bg-[#F3F4F6] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {[
              ['Core Focus Domains', 'Bioinformatics & Medicinal Chemistry'],
              ['Training Architecture', 'Introductory R/Python to Track Modules'],
              ['Governance & Reach', 'Peer-Led & University Chapters'],
              ['Training Partner', PARTNERS[0].name],
            ].map(([k, v], i) => (
              <div key={k} className="p-4 sm:px-5">
                <div className="text-xs font-medium text-[#6B7280]">{k}</div>
                <div className={`mt-1 text-sm font-semibold ${i === 3 ? 'text-[#7B1626]' : ''}`}>{v}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className={`${section} bg-[#F3F4F6]`}>
          <div className={wrap}>
            <SectionHeader eyebrow="About GCBN" title="A peer-led scientific community for computational biosciences" />
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                {[
                  { icon: Target, label: 'Mission', text: ABOUT.mission },
                  { icon: Telescope, label: 'Vision', text: ABOUT.vision },
                ].map(({ icon: Icon, label, text }) => (
                  <div key={label} className="rounded-2xl border border-[#D1D5DB] bg-white p-6">
                    <Icon className="h-5 w-5 text-[#7B1626]" />
                    <h3 className="mt-3 font-display text-lg font-bold">{label}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{text}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-[#D1D5DB] bg-white p-6 lg:col-span-5">
                <h3 className="font-display text-lg font-bold">Objectives</h3>
                <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
                  {ABOUT.objectives.map((o) => (
                    <li key={o} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B1626]" /><span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FOCUS */}
        <section id="focus" className={`${section} bg-white`}>
          <div className={wrap}>
            <SectionHeader
              eyebrow="Research & Capacity Domains"
              title="Two core tracks advancing computation in the biosciences"
              description="Structured training combined with collaborative research initiatives."
            />
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {FOCUS_TRACKS.map((t) => (
                <article key={t.id} className="flex flex-col overflow-hidden rounded-2xl border border-[#D1D5DB] bg-white">
                  <div className="overflow-hidden border-b border-[#E5E7EB] bg-[#181A1F]">
                    <MediaFrame src={t.imageUrl} alt={t.imageAlt} title={t.title} className="aspect-[16/9] w-full" imgClassName="aspect-[16/9] w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-[#4B5563]">
                        <span className="font-semibold text-[#7B1626]">{t.index}</span><span aria-hidden="true">·</span><span>{t.subtitle}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight [text-wrap:balance]">{t.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#374151]">{t.summary}</p>
                      <ul className="mt-5 space-y-2 border-t border-[#E5E7EB] pt-5 text-sm text-[#4B5563]">
                        {t.capabilities.map((c) => (
                          <li key={c} className="flex items-start gap-2.5">
                            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B1626]" /><span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-5">
                      <p className="text-xs text-[#6B7280]">{t.topics.join(' · ')}</p>
                      <button type="button" onClick={() => joinWith('Attend Training Workshops', t.title)} className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#7B1626] hover:text-[#5E101C]">
                        <span>Join this track</span><ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EVENTS */}
        <section id="events" className={`${section} bg-[#F3F4F6]`}>
          <div className={wrap}>
            <SectionHeader
              eyebrow="Events & Activities"
              title="Workshops, seminars and community gatherings"
              description="Join us in person or online. Past events are archived for reference."
              action={
                <div role="tablist" aria-label="Filter events" className="flex items-center gap-1 self-start rounded-xl border border-[#D1D5DB] bg-white p-1 md:self-auto">
                  {(['upcoming', 'past'] as const).map((tab) => (
                    <button key={tab} type="button" role="tab" aria-selected={eventTab === tab} onClick={() => setEventTab(tab)}
                      className={`min-h-[36px] rounded-lg px-4 py-2 text-xs font-medium capitalize ${eventTab === tab ? 'bg-[#181A1F] text-white' : 'text-[#4B5563] hover:text-[#111827]'}`}>
                      {tab} ({tab === 'upcoming' ? upcoming.length : past.length})
                    </button>
                  ))}
                </div>
              }
            />
            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {shownEvents.length ? (
                shownEvents.map((e) => <EventCard key={e.id} event={e} past={eventTab === 'past'} />)
              ) : (
                <p className="rounded-2xl border border-dashed border-[#D1D5DB] bg-white p-8 text-sm text-[#4B5563] lg:col-span-2">
                  No {eventTab} events listed right now. Follow us or <a href="#contact" className="font-semibold text-[#7B1626] hover:underline">get in touch</a> to hear about the next one.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* TRAINING */}
        <section id="workshops" className={`${section} bg-white`}>
          <div className={wrap}>
            <SectionHeader
              eyebrow="Training Structure"
              title="From programming fundamentals to specialised tracks"
              description="Designed for beginners and experienced researchers alike. Open any module to see topics, tools and dataset focus."
              action={
                <div role="tablist" aria-label="Filter modules by stage" className="flex flex-wrap items-center gap-1 rounded-xl border border-[#D1D5DB] bg-[#F3F4F6] p-1">
                  {WORKSHOP_FILTERS.map((f) => (
                    <button key={f} type="button" role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
                      className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium ${filter === f ? 'bg-[#181A1F] text-white' : 'text-[#4B5563] hover:text-[#111827]'}`}>
                      {f}
                    </button>
                  ))}
                </div>
              }
            />
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {modules.map((m) => (
                <button key={m.id} type="button" onClick={() => setSelectedModule(m)} className="group flex flex-col justify-between rounded-2xl border border-[#D1D5DB] bg-[#F3F4F6] p-6 text-left transition-colors hover:border-[#7B1626] hover:bg-white">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="font-semibold text-[#7B1626]">{m.code}</span><span className="text-[#4B5563]">{m.level}</span>
                    </div>
                    <div className="mt-3 text-xs font-medium text-[#6B7280]">{m.stage} · {m.track}</div>
                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight [text-wrap:balance]">{m.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{m.summary}</p>
                  </div>
                  <div className="mt-6 border-t border-[#E5E7EB] pt-4">
                    <p className="font-mono text-xs text-[#6B7280]">{m.tools.join(' · ')}</p>
                    <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#7B1626]">
                      <span className="inline-flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" /><span>View syllabus</span></span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section id="team" className={`${section} bg-[#F3F4F6]`}>
          <div className={wrap}>
            <SectionHeader eyebrow="Leadership & Team" title="The people behind GCBN" description="Scientists, educators and practitioners volunteering their expertise to grow the community." />
            <div className="mt-10 space-y-12">
              {TEAM_GROUPS.map((g) => {
                const members = TEAM.filter((m) => m.group === g);
                if (!members.length) return null;
                return (
                  <div key={g}>
                    <h3 className="border-b border-[#D1D5DB] pb-2 font-mono text-xs font-semibold uppercase tracking-wide text-[#4B5563]">{g}</h3>
                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {members.map((m) => <TeamCard key={m.id} member={m} />)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* COMMUNITY */}
        <section id="community" className="border-t border-[#272A32] bg-[#181A1F] py-16 text-white lg:py-20">
          <div className={wrap}>
            <SectionHeader dark eyebrow="Community & Chapters" title="Built on openness, peer support, and collective excellence"
              description="GCBN brings together students, researchers, educators and industry stakeholders united by computation, chemistry and bioscience." />
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border border-[#374151] bg-[#22252C] lg:col-span-5">
                <MediaFrame src={GCBN_IMAGES.community} alt="Researchers and students collaborating over laptops in a seminar room" title="GCBN Community" className="aspect-[4/3] h-full w-full" imgClassName="aspect-[4/3] h-full w-full object-cover" />
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                {COMMUNITY_PILLARS.map((p) => (
                  <div key={p.index} className="rounded-2xl border border-[#374151] bg-[#22252C] p-6">
                    <div className="font-mono text-xs font-medium text-[#E5A9B1]">{p.index}</div>
                    <h3 className="mt-2.5 font-display text-lg font-bold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">{p.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-col justify-between gap-6 rounded-2xl border border-[#4B5563] bg-[#272A32] p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 font-mono text-xs text-[#E5A9B1]"><Building2 className="h-4 w-4" /><span>Institutional chapters across Ghana</span></div>
                <h3 className="mt-2.5 font-display text-xl font-bold">Communities of practice within higher education</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">We are establishing campus chapters so students and faculty can collaborate locally while anchored to the national network.</p>
              </div>
              <button type="button" onClick={() => joinWith('Establish an Institutional Chapter')} className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#7B1626] px-4 py-3 text-xs font-semibold text-white hover:bg-[#5E101C]">
                <span>Start a campus chapter</span><ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* PARTNERS */}
        <section id="partners" className={`${section} bg-white`}>
          <div className={wrap}>
            <SectionHeader eyebrow="Partners" title="Collaborating to build capacity" />
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PARTNERS.map((p) => (
                <div key={p.name} className="rounded-2xl border border-[#D1D5DB] bg-[#F3F4F6] p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#4B5563]"><Users className="h-4 w-4 text-[#7B1626]" /><span>{p.role}</span></div>
                  <h3 className="mt-2 font-display text-xl font-bold">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{p.description}</p>
                  {p.href && <a href={p.href} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7B1626] hover:underline">Visit website<ArrowUpRight className="h-3.5 w-3.5" /></a>}
                </div>
              ))}
              <div className="flex flex-col justify-center rounded-2xl border border-dashed border-[#9CA3AF] p-6">
                <h3 className="font-display text-lg font-bold">Become a partner</h3>
                <p className="mt-2 text-sm text-[#4B5563]">Interested in co-hosting a workshop or supporting open computational biosciences education in Ghana?</p>
                <a href="#contact" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7B1626] hover:underline"><span>Connect with GCBN</span><ArrowRight className="h-3.5 w-3.5" /></a>
              </div>
            </div>
          </div>
        </section>

        {/* JOIN */}
        <section id="join" className={`${section} bg-[#F3F4F6]`}>
          <div className={`${wrap} grid grid-cols-1 gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-5">
              <SectionHeader eyebrow="Get Involved" title="Join the network or launch an institutional chapter"
                description="Students, researchers, educators and industry stakeholders are all welcome. Register your interest and we will follow up." />
            </div>
            <div className="lg:col-span-7">
              <JoinForm goal={goal} setGoal={setGoal} track={track} setTrack={setTrack} />
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className={`${section} bg-white`}>
          <div className={`${wrap} flex flex-col justify-between gap-8 md:flex-row md:items-center`}>
            <SectionHeader eyebrow="Contact" title="Questions, collaborations or media enquiries?" />
            <div className="space-y-3 text-sm text-[#374151]">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 font-semibold text-[#7B1626] hover:underline"><Mail className="h-4 w-4" />{SITE.email}</a>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#6B7280]" />{SITE.location}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#272A32] bg-[#181A1F] py-8 text-[#D1D5DB]">
        <div className={`${wrap} flex flex-col items-start justify-between gap-4 text-xs sm:flex-row sm:items-center`}>
          <div>© {new Date().getFullYear()} {SITE.name} ({SITE.short})</div>
          <div className="flex flex-wrap items-center gap-6">
            {SITE.socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">{s.label}</a>)}
            <a href="#events" className="hover:text-white">Events</a>
            <a href="#team" className="hover:text-white">Team</a>
            <a href="#join" className="font-semibold text-[#E5A9B1] hover:text-white">Join GCBN</a>
          </div>
        </div>
      </footer>

      <ModuleModal module={selectedModule} onClose={() => setSelectedModule(null)} onRegisterInterest={(t) => joinWith('Attend Training Workshops', t)} />
    </div>
  );
}
