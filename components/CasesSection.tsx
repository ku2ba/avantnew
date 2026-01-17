import { Card, CardContent } from "@/components/ui/card"

const cases = [
  { title: "Кейс 1", description: "Описание кейса 1" },
  { title: "Кейс 2", description: "Описание кейса 2" },
  { title: "Кейс 3", description: "Описание кейса 3" },
]

export default function CasesSection() {
  return (
    <section className="w-full py-12 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-unbounded font-bold text-black mb-8">
          Кейсы
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((caseItem, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <h3 className="font-montserrat text-lg font-semibold text-gray-900 mb-2">
                  {caseItem.title}
                </h3>
                <p className="font-montserrat text-gray-600">
                  {caseItem.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
