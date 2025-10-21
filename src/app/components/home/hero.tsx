import Image from "next/image";
import { Button } from "../ui/button";
import { TrustedBrands } from "./TrustedBrands";
import { CheckSquare2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="w-full flex flex-col items-center bg-background">
      <section className="mt-30 w-[90%] lg:mt-40 lg:w-[90%] md:mt-30 md:justify-start min-h-fit md:min-h-fit flex flex-col items-center justify-start lg:justify-center lg:min-h-screen">
        <div className="flex flex-col-reverse justify-center items-center md:items-start lg:items-center lg:flex-row gap-4 md:gap-8 md:w-full lg:w-full">
          {/* left */}
          <div className="flex lg:flex-1 lg:flex md:w-[90%] flex-col items-start justify-center gap-2 md:flex md:gap-4">
            <h1 className="font-bold font-work text-3xl sm:text-3xl md:text-5xl lg:text-6xl lg:text-left text-primary lg:leading-14">
              <span className="text-nowrap">Transforme votre CV.</span> Décroche
              ton job de rêve.
            </h1>
            <p className="font-nunito text-lg text-hover md:text-2xl lg:text-xl">
              La solution complète pour votre évolution professionnelle
            </p>
            <Button
              size={"lg"}
              className="mt-4 py-6 text-base md:text-2xl md:py-8 font-bold bg-[#FFA810] hover:bg-[#FED070] font-work"
            >
              Créer mon compte maintenant
            </Button>
          </div>

          {/* right */}
          <div className="w-full md:w-full flex-1 flex items-center justify-center md:justify-center">
            <div className="">
              <Image
              className="w-[400px] h-[300px] md:w-[600px] md:h-[500px]"
                src="/hero/hero.svg"
                alt="illustration that represents the website goal of enhancing applicants CVs"
                width={450}
                height={300}
              />
            </div>
          </div>
        </div>
        <div className="my-12 md:flex md:my-6 gap-2 md:gap-8 lg:gap-8 font-work hidden text-hover sm:hidden">
          <div className="flex gap-1 items-center">
            <CheckSquare2 className="text-primary h-4 w-4 lg:h-6 lg:w-6" />
            <p className="text-[11px] lg:text-base md:text-xl text-nowrap">Candidat valorisé</p>
          </div>
          <div className="flex gap-1 items-center">
            <CheckSquare2 className="text-primary h-4 w-4 lg:h-6 lg:w-6" />
            <p className="text-[11px] lg:text-base md:text-xl text-nowrap">Opportunités ciblées</p>
          </div>
          <div className="flex gap-1 items-center">
            <CheckSquare2 className="text-primary h-4 w-4 lg:h-6 lg:w-6" />
            <p className="text-[11px] lg:text-base md:text-xl text-nowrap">Visibilité recruteur</p>
          </div>
        </div>
        <TrustedBrands />
      </section>
    </section>
  );
}
