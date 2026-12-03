import { MapPin, FileText } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { LinkedinIcon } from '../components/icons/LinkedinIcon';
import { PROFILE } from '@/content/site';
import { ProfileRail } from '@/components/sections/ProfileRail';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { useSEO } from '@/hooks/useSEO';

export default function Home() {
  useSEO({
    title: `${PROFILE.name}, ${PROFILE.role}`,
    description: PROFILE.status,
    path: '/',
  });

  return (
    <div>
      <div className="mb-2">
        {/* From sm up the white Resume button sits right of the name and title.
            On a phone it hides, and the resume joins GitHub and LinkedIn as an
            icon, so the long title gets the full width. */}
        <div className="flex items-center justify-between flex-wrap gap-x-3 gap-y-1.5">
          <div className="min-w-0">
            <h1 className="font-title text-heading text-[1.9rem] sm:text-[2.2rem] leading-none xs:whitespace-nowrap pt-1">{PROFILE.name}</h1>
            <p className="font-dot text-heading text-[12px] sm:text-[13px] mt-1 text-balance">{PROFILE.role}</p>
          </div>
          {/* The wrapper hides it: hidden and the btn utility both set display. */}
          <div className="hidden sm:block shrink-0 ml-auto">
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn gap-1.5 py-2"
            >
              <FileText size={12} />
              Resume
            </a>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 mt-0.5 w-full">
          <span className="inline-flex items-center gap-1.5 text-dim text-[11px] font-dot whitespace-nowrap">
            <MapPin size={13} />
            {PROFILE.location}
          </span>
          {/* On a phone each icon gets a narrow w-7 tap box, which keeps them close. */}
          <div className="flex items-center sm:gap-2 -mr-1.5 sm:mr-0">
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume"
              className="sm:hidden text-dim hover:text-heading transition-colors flex items-center justify-center w-7 h-9"
            >
              <FileText size={16} />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-dim hover:text-heading transition-colors flex items-center justify-center w-7 h-9 sm:w-auto sm:h-auto"
            >
              <SiGithub size={16} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-dim hover:text-heading transition-colors flex items-center justify-center w-7 h-9 sm:w-auto sm:h-auto"
            >
              <LinkedinIcon size={16} />
            </a>
          </div>
        </div>
      </div>

      <p className="text-sm leading-relaxed mt-1 mb-3">{PROFILE.status}</p>

      <div className="border-b border-border mb-4" />

      <ProfileRail />

      <div className="mt-2.5" />

      <FeaturedProjects />
    </div>
  );
}
