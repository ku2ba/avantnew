import Image from "next/image"
import { Button } from "@/components/ui/button"

const services = [
  { name: "Приемка квартир" },
  { name: "Взыскание с застройщика" },
  { name: "Помощь в сфере криптовалют" },
  { name: "Банкротство" },
  { name: "Трудовые разногласия" },
  { name: "Строительно-техническая экспертиза жилых и коммерческих помещений" },
  { name: "Взыскание задолженностей" },
]

export default function ServicesForIndividuals() {
  return (
    <section className="w-full py-12 px-6 bg-white">
      <h2 className="text-2xl sm:text-3xl font-unbounded font-bold text-black mb-8 max-w-6xl mx-auto">
        Услуги физическим лицам
      </h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div key={index} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 relative">
              <Image
                src="/logo2.png"
                alt="Logo"
                width={48}
                height={48}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-montserrat text-gray-900 mb-2">{service.name}</h3>
              <Button 
                variant="outline" 
                size="sm"
                className="font-montserrat"
              >
                Подробнее
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
