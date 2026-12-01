import { Linkedin, Mail } from 'lucide-react';
import { TeamMember } from '../data/gcbnData';
import { MediaFrame } from './MediaFrame';

const initials = (name: string) =>
  name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="flex flex-col rounded-2xl border border-[#D1D5DB] bg-white p-5">
      <div className="flex items-center gap-4">
        {member.photo ? (
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#E5E7EB] bg-[#F3F4F6]">
            <MediaFrame src={member.photo} alt={`Portrait of ${member.name}`} title={initials(member.name)} className="h-full w-full" imgClassName="h-full w-full object-cover" />
          </div>
        ) : (
          <div aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#7B1626] font-display text-lg font-bold text-white">
            {initials(member.name)}
          </div>
        )}
        <div className="min-w-0">
          <h4 className="font-display text-base font-bold text-[#111827]">{member.name}</h4>
          <p className="text-xs font-semibold text-[#7B1626]">{member.role}</p>
          <p className="text-xs text-[#6B7280]">{member.affiliation}</p>
        </div>
      </div>

      {member.bio && <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">{member.bio}</p>}

      {(member.email || member.linkedin || member.orcid) && (
        <div className="mt-4 flex items-center gap-3 border-t border-[#E5E7EB] pt-3 text-[#4B5563]">
          {member.email && (
            <a href={`mailto:${member.email}`} aria-label={`Email ${member.name}`} className="hover:text-[#7B1626]"><Mail className="h-4 w-4" /></a>
          )}
          {member.linkedin && (
            <a href={member.linkedin} target="_blank" rel="noreferrer" aria-label={`${member.name} on LinkedIn`} className="hover:text-[#7B1626]"><Linkedin className="h-4 w-4" /></a>
          )}
          {member.orcid && (
            <a href={member.orcid} target="_blank" rel="noreferrer" className="font-mono text-xs font-semibold hover:text-[#7B1626]">ORCID</a>
          )}
        </div>
      )}
    </article>
  );
}
