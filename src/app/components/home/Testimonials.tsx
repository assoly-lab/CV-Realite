import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";
import { StarIcon } from "lucide-react";

const testimonials = [
  {
    "name": "Sophie L.",
    "rating": 5,
    "description": "Grâce à cette application, j’ai pu transformer mon CV en un document professionnel et moderne. En quelques minutes, j’ai eu plus de retours que jamais !"
  },
  {
    "name": "Karim D.",
    "rating": 4,
    "description": "J’étais perdu sur la mise en page et les formulations à utiliser. L’outil m’a vraiment guidé pas à pas pour créer un CV clair et percutant."
  },
  {
    "name": "Amélie R.",
    "rating": 5,
    "description": "Simple, rapide et efficace ! Mon CV avait l’air bien plus professionnel, et j’ai décroché un entretien dès la première semaine."
  },
  {
    "name": "Thomas G.",
    "rating": 5,
    "description": "Ce que j’ai adoré, c’est la facilité d’utilisation. Même sans expérience en design, j’ai pu créer un CV élégant et bien structuré."
  },
  {
    "name": "Fatima Z.",
    "rating": 4,
    "description": "L’application m’a aidée à mieux valoriser mes compétences. Les suggestions de contenu étaient vraiment pertinentes !"
  },
  {
    "name": "Julien M.",
    "rating": 5,
    "description": "Un vrai gain de temps. J’ai refait mon CV en quelques clics, et le résultat est impeccable. Je recommande à 100 % !"
  }
]

const Testimonials = () => {


  return (
     <div className="min-h-screen flex justify-center items-center md:items-start md:min-h-fit lg:items-center py-12 px-6 bg-white">
    <div>
      <h2 className="text-5xl font-semibold text-center font-work text-primary">
        Vos succès, notre fierté
      </h2>
      <p className="mt-3 text-center text-hover text-base font-nunito">
        Découvrez comment nos outils ont aidé des centaines de candidats à améliorer leur CV et à décrocher plus d’entretiens.
      </p>
      <div className="mt-8 sm:mt-14 w-full max-w-(--breakpoint-xl) mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 overflow-hidden border-background">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col outline-solid outline-1 outline-background outline-r-0 px-6 py-8"
            >
              <div className="flex items-center justify-center gap-2">
                <StarIcon className="w-6 h-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="w-6 h-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="w-6 h-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="w-6 h-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="w-6 h-6 fill-yellow-500 stroke-yellow-500" />
              </div>
              <p className="my-6 text-[17px] text-center max-w-md font-nunito text-hover">
                &quot;{testimonial.description}&quot;
              </p>
              <div className="mt-auto flex items-center justify-center gap-3">
                <Avatar className="size-9">
                  <AvatarFallback className="text-xl font-medium bg-primary text-white font-nunito">
                    {testimonial.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-lg font-semibold font-nunito text-primary">{testimonial.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
  );
};

export default Testimonials;
