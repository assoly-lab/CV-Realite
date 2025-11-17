import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Separator } from "@/app/components/ui/separator";
import { cn } from "@/lib/utils";
import { CircleCheck, FileCheck2, Briefcase, LucideAward } from "lucide-react";

const plans = [
  {
    name: "Pack SmartCV",
    price: "99 MAD/an",
    isNew: true,
    description: "Pour tous les chercheurs d'emploi",
    features: [
      "Upload du CV existant ou génération d'un CV ATS-Optimisé",
      "CV Web hébergé, interactif et accessible à tout moment",
      "Tracing (vues, géolocalisation, clics)",
      "Partage multicanal : WhatsApp, Email, LinkedIn, Facebook…",
    ],
    buttonText: "Voir les détails",
    icon: FileCheck2
  },
  {
    name: "Formule START",
    price: "60 MAD/mois",
    isRecommended: true,
    description: "Pour les jeunes diplômés et stagiaires",
    features: [
      "Rédaction et optimisation de CV",
      "Analyse SEO complète du CV",
      "Création de CV ATS-Friendly",
      "CV Web interactif",
    ],
    buttonText: "Voir les détails",
    isPopular: true,
    icon: LucideAward
  },
  {
    name: "Formule PRO",
    price: "120 MAD/mois",
    description: "Pour les profils expérimentés ou en reconversion",
    features: [
      "Rédaction et optimisation de CV",
      "Analyse SEO complète du CV",
      "Création de CV ATS-Friendly",
      "CV Web interactif",
      "Analyse salaire vs compétences",
    ],
    buttonText: "Voir les détails",
    icon: Briefcase
  },
];

const Pricing = () => {
  return (
    <div id="pricing" className="min-h-screen flex flex-col items-center justify-center py-12 lg:px-6">
      <h1 className="text-4xl sm:text-6xl font-semibold text-center font-work text-primary">
        Nos formules et tarifs
      </h1>
      <div className="w-[90%]">
        <p className="font-nunito text-hover mt-2 text-center">
          Choisissez la formule qui correspond le mieux à vos besoins
          professionnels
        </p>
      </div>

      <div className="mt-12 sm:mt-16 w-[90%] lg:w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-3 items-center gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "flex flex-col relative rounded-lg p-6 bg-white border-2 h-full font-work w-full mx-0 md:mx-auto  md:w-[60%] lg:w-full lg:mx-0",
              plan.isPopular ? "border-purple-600 py-10" : "border-hover/50"
            )}
          >
            {plan.isPopular && (
              <Badge className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-purple-600">
                POPULAIRE
              </Badge>
            )}
            {plan.isNew && (
              <Badge className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2">
                NOUVEAU
              </Badge>
            )}
            <div className="flex gap-1 text-primary">
              <plan.icon />
              <h3 className="text-lg font-medium">{plan.name}</h3>
            </div>

            <p className="mt-2 text-4xl font-bold text-primary">{plan.price}</p>
            <p className="mt-4 font-medium text-hover">{plan.description}</p>
            <Separator className="my-4 text-primary" />
            <ul className="space-y-2 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-hover">
                  <CircleCheck className="h-4 shrink-0 w-4 mt-1 text-green-600" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              size="lg"
              className={cn(
                "w-full mt-6 self-end",
                plan.isPopular
                  ? "bg-purple-600 hover:bg-purple-700"
                  : "bg-primary/80 hover:bg-primary"
              )}
            >
              {plan.buttonText}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
