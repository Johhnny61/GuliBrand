import { Card, CardContent } from "@/components/ui/card";
import { Pencil, Scissors, Layers, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Pencil,
    title: "Дизайн",
    description: "Разработка индивидуального дизайна согласно вашим требованиям",
    number: "01"
  },
  {
    icon: Scissors,
    title: "Раскрой",
    description: "Точный раскрой материалов на современном оборудовании",
    number: "02"
  },
  {
    icon: Layers,
    title: "Пошив",
    description: "Профессиональный пошив опытными мастерами",
    number: "03"
  },
  {
    icon: CheckCircle,
    title: "Контроль",
    description: "Строгий контроль качества на каждом этапе производства",
    number: "04"
  }
];

export default function ProcessSection() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Этапы работы
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl">
            От идеи до готового изделия — проверенный процесс
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <div key={index} className="relative" data-testid={`step-${index}`}>
              <Card className="h-full hover-elevate active-elevate-2 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="text-6xl font-heading font-bold text-secondary/20">
                      {step.number}
                    </span>
                  </div>
                  <div className="inline-flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-primary/10">
                    <step.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-secondary/30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
