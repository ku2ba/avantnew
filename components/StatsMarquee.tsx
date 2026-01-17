"use client"

import { Card } from "@/components/ui/card"

const stats = [
  { text: ">600 дел выиграно" },
  { text: ">70% споров урегулированы в досудебном порядке" },
  { text: "10 квалифицированных юристов" },
  { text: "5 лет на рынке" },
]

export default function StatsMarquee() {
  return (
    <section className="w-full py-8 bg-gray-50 overflow-hidden">
      <div className="relative flex gap-4 animate-marquee whitespace-nowrap">
        {/* Первый набор карточек */}
        {stats.map((stat, index) => (
          <Card
            key={`first-${index}`}
            className="flex-shrink-0 px-6 py-4 min-w-[250px] bg-white"
          >
            <p className="font-montserrat text-gray-900 text-center">
              {stat.text}
            </p>
          </Card>
        ))}
        {/* Дублируем для бесшовной анимации */}
        {stats.map((stat, index) => (
          <Card
            key={`second-${index}`}
            className="flex-shrink-0 px-6 py-4 min-w-[250px] bg-white"
          >
            <p className="font-montserrat text-gray-900 text-center">
              {stat.text}
            </p>
          </Card>
        ))}
      </div>
    </section>
  )
}
