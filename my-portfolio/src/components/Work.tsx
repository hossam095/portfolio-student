import { useEffect, useRef } from "react"
import { useInView } from "../hooks/useInView"
import { Calendar, MapPin } from "lucide-react"
import { useLanguage } from "../i18n/LanguageContext"
import { translations } from "../i18n/translations"
import SectionHeader from "./SectionHeader"
import { education } from "../data/work"
import Section from "./Section"
import { trackSectionView } from "../utils/analytics"

function Work() {
  const { language } = useLanguage()
  const t = translations[language]
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.18, once: false })
  const hasTrackedRef = useRef(false)

  useEffect(() => {
    if (inView && !hasTrackedRef.current) {
      trackSectionView("work")
      hasTrackedRef.current = true
    }
  }, [inView])

  return (
    <Section id="work" className="bg-transparent min-h-screen">
      <div ref={ref} className="max-w-4xl mx-auto w-full px-6 flex flex-col">
        <div
          className={`transition-all duration-500 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[8px]"}`}
          style={{ transitionDelay: inView ? "0ms" : "0ms" }}
        >
          <SectionHeader
            title={t.education.title}
            description={t.education.description}
          />
        </div>
        <div className="flex flex-col gap-10">
          {education.map((item, itemIndex) => {
            const baseDelay = 120 + itemIndex * 160
            return (
              <div key={item.company.en}>
                <div
                  className={`flex items-center gap-4 px-6 justify-between transition-all duration-400 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[8px]"}`}
                  style={{ transitionDelay: inView ? "0ms" : `${baseDelay}ms` }}
                >
                  <h2 className="text-lg font-semibold">{item.company[language]}</h2>
                  <span className="text-zinc-400 text-right">{item.role[language]}</span>
                </div>
                <hr
                  className={`w-full border-cyan-400/30 my-4 transition-all duration-400 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[8px]"}`}
                  style={{ transitionDelay: inView ? "0ms" : `${baseDelay + 60}ms` }}
                />
                <div
                  className={`flex items-center gap-4 px-6 text-sm text-zinc-400 transition-all duration-400 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[8px]"}`}
                  style={{ transitionDelay: inView ? "0ms" : `${baseDelay + 100}ms` }}
                >
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-zinc-400" />
                    <p>{item.period[language]}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-zinc-400" />
                    <p>{item.location}</p>
                  </div>
                </div>
                {item.responsibilities.length > 0 && (
                  <ul className="space-y-2 text-sm leading-relaxed text-zinc-300 px-6 mt-4">
                    {item.responsibilities.map((responsibility, index) => {
                      const delayMs = baseDelay + 140 + index * 70
                      return (
                        <li
                          key={index}
                          className={`transition-all duration-400 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[8px]"}`}
                          style={{ transitionDelay: inView ? "0ms" : `${delayMs}ms` }}
                        >
                          • {responsibility[language]}
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

export default Work
