import {
  BrainCircuit,
  FileCheck2,
  ListTodo,
  ChartNoAxesCombined
} from "lucide-react";

const feature = [
  {
    title: "Évaluation CV",
    description:
      "Score de compatibilité avec les offres et conseils personnalisés pour réussir.",
    icon: <FileCheck2 className="size-6" />,
  },
  {
    title: "CV ATS-Friendly",
    description:
      "Optimisation pour les systèmes de recrutement modernes et algorithmes d'embauche.",
    icon: <ChartNoAxesCombined className="size-6" />,
  },
  {
    title: "IA Assistante",
    description:
      "Conseils personnalisés et coaching de carrière avec intelligence artificielle avancée.",
    icon: <BrainCircuit className="size-6" />,
  },
  {
    title: "Gestion Candidatures",
    description:
      "Suivi complet et organisation intelligente de toutes vos démarches professionnelles.",
    icon: <ListTodo className="size-6" />,
  },
];

const OurServices = () => {
  return (
    <section id="about" className="min-h-screen md:min-h-fit lg:min-h-screen lg:mt-8">
      <div className="mb-16">
        <div className="flex w-full flex-col items-center mb-16">
          <div className="flex flex-col items-center space-y-2 text-center md:max-w-3xl md:text-center">
            <h2 className="text-2xl md:text-5xl text-primary font-work font-bold">
              Pourquoi choisir CVRéalité ?
            </h2>
          </div>
        </div>
        <div className="mx-auto  grid w-[80%] lg:max-w-5xl gap-6 md:grid-cols-2">
          {feature.map((feature, idx) => (
            <div
              className="bg-white flex flex-col justify rounded-lg p-6  md:p-8 shadow-md"
              key={idx}
            >
              <span className="bg-purple-100 text-purple-600 mb-2 lg:mb-6 flex size-11 items-center justify-center rounded-md">
                {feature.icon}
              </span>
              <div>
                <h3 className="text-lg font-medium md:text-2xl font-work text-primary">
                  {feature.title}
                </h3>
                <p className="mt-2 font-nunito text-hover">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { OurServices };
