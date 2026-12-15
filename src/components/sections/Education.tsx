import { GraduationCap, Factory, Settings, Award, Zap, Gauge, ExternalLink } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'
import { educationItems } from '../../data/education'

const iconMap: Record<string, LucideIcon> = { GraduationCap, Factory, Settings, Award, Zap, Gauge }

export default function Education() {
  const education = educationItems.filter((item) => item.type === 'education')
  const certifications = educationItems.filter((item) => item.type === 'certification')

  return (
    <section id="education" className="section-padding relative" aria-label="Education and certifications">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="05"
          label="Education"
          title="Education & certifications"
          subtitle="Academic background and professional qualifications."
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gray-500 mb-5">Degrees</h3>
            <ul className="space-y-4">
              {education.map((item) => {
                const Icon = iconMap[item.icon] || GraduationCap
                return (
                  <li key={item.title} className="glass-card flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/20">
                      <Icon className="w-6 h-6 text-amber-400" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-display text-lg font-semibold text-gray-100">{item.title.trim()}</h4>
                      {item.institution && <p className="text-sm text-gray-400 mt-1">{item.institution}</p>}
                      {item.year && <p className="text-xs text-gray-500 mt-1 tabular-nums">{item.year}</p>}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gray-500 mb-5">Certifications</h3>
            <ul className="grid grid-cols-1 xs:grid-cols-2 gap-4">
              {certifications.map((item) => {
                const Icon = iconMap[item.icon] || Award
                const meta = [item.issuer, item.year].filter(Boolean).join(' · ')
                return (
                  <li key={item.title}>
                    <TiltCard className="glass rounded-2xl p-5" max={8}>
                      <div className="tilt-pop flex h-full flex-col">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20 mb-4">
                          <Icon className="w-5 h-5 text-amber-400" />
                        </div>
                        <h4 className="font-medium text-gray-100 leading-snug">{item.title}</h4>
                        {meta && <p className="text-xs text-gray-500 mt-1">{meta}</p>}
                        {item.credentialUrl && (
                          <a
                            href={item.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-amber-400 hover:underline"
                          >
                            Verify credential
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </TiltCard>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
