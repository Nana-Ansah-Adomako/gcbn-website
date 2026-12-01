import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Focus', href: '#focus' },
  { label: 'Events', href: '#events' },
  { label: 'Training', href: '#workshops' },
  { label: 'Team', href: '#team' },
  { label: 'Partners', href: '#partners' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a href="#top" className="shrink-0 whitespace-nowrap font-display text-lg font-bold tracking-tight text-[#111827]">GCBN</a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-sm font-medium text-[#4B5563] lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="relative shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[#111827] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#7B1626] after:transition-all hover:after:w-full">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a href="#join" className="hidden min-h-[40px] items-center justify-center whitespace-nowrap rounded-lg bg-[#7B1626] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5E101C] sm:inline-flex">Join GCBN</a>
          <button type="button" onClick={() => setOpen((p) => !p)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#D1D5DB] bg-[#F3F4F6] p-2 text-[#111827] lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-[#E5E7EB] bg-[#F3F4F6] px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-sm font-medium text-[#111827] hover:text-[#7B1626]">{l.label}</a>
            ))}
            <a href="#join" onClick={() => setOpen(false)} className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#7B1626] px-4 py-2.5 text-sm font-semibold text-white">Join GCBN</a>
          </div>
        </nav>
      )}
    </header>
  );
}
