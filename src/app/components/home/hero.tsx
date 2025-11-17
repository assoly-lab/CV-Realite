import { Button } from "../ui/button";
import { TrustedBrands } from "./TrustedBrands";
import { ArrowRight, TrendingUp, Users, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative px-6 py-24 max-w-5xl mx-auto text-center">
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 border border-purple-200">
                <Zap className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-semibold text-purple-700 font-work">Alimenté par l&apos;IA avancée</span>
              </div>
    
              {/* Main Headline */}
              <h1 className="text-5xl sm:text-3xl md:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight text-balance font-work">
                Transformez votre CV.{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 bg-clip-text text-transparent">
                    Décroche ton job de rêve.
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-200 via-purple-100 to-indigo-200 opacity-30 blur-xl -z-10 scale-110"></span>
                </span>
              </h1>
    
              {/* Subheading */}
              <p className="text-lg md:text-xl text-purple-400 leading-relaxed max-w-2xl mx-auto text-balance font-nunito">
                La solution complète pour votre évolution professionnelle.
              </p>
    
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
                   <Button
                     size={"lg"}
                     className="py-6 text-base md:text-2xl md:py-8 font-semibold bg-purple-600 hover:bg-purple-700 font-work"
                   >
                     Créer mon compte maintenant <ArrowRight className="w-8 h-8" />
                   </Button>
              </div>
    
              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center gap-6 pt-8 text-sm text-slate-600 font-nunito">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center text-xs font-bold text-purple-700">✓</div>
                  <span>Candidat valorisé</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center text-xs font-bold text-purple-700">✓</div>
                  <span>Opportunités ciblées</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center text-xs font-bold text-purple-700">✓</div>
                  <span>Visibilité recruteur</span>
                </div>
              </div>
            </div>
    
            {/* Visual Element - Centered Below */}
            <div className="mt-24 pt-24">
              <div className="relative mx-auto max-w-2xl">
                {/* Gradient background orbs */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-88 h-88 lg:w-96 lg:h-96 bg-gradient-to-br from-purple-300/90 via-purple-200/90 to-indigo-300/90 rounded-full blur-3xl"></div>
                
                {/* Main stats card */}
                <div className="relative z-10 backdrop-blur-md bg-white/70 border border-white/50 rounded-3xl px-4 py-8 lg:px-12 lg:py-12 shadow-lg">
                  <div className="grid grid-cols-3 gap-2 md:gap-12">
                    <div className="text-center space-y-2">
                      <div className="text-2xl lg:text-4xl font-bold text-purple-600">50K+</div>
                      <p className="text-sm text-primary font-medium">Candidats aidés</p>
                    </div>
                    <div className="border-l border-r border-slate-200">
                      <div className="text-center space-y-2">
                        <div className="text-2xl lg:text-4xl font-bold text-purple-500">4.9★</div>
                        <p className="text-sm text-primary font-medium">Note moyenne</p>
                      </div>
                    </div>
                    <div className="text-center space-y-2">
                      <div className="text-2xl lg:text-4xl font-bold text-indigo-600">2.5x</div>
                      <p className="text-sm text-primary font-medium">Plus d&apos;entretiens</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
    
            {/* Bottom Features */}
            <div className="mt-32 pt-24 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
              <div className="space-y-3">
                <div className="w-full flex items-center justify-center">
                  <Zap className="w-12 h-12 text-purple-600 bg-purple-100 p-3 rounded-lg" />
                </div>
                <h3 className="text-lg font-semibold text-primary font-work">Optimisation ATS</h3>
                <p className="text-sm text-slate-600 font-nunito">Votre CV passe les filtres automatiques des recruteurs</p>
              </div>
    
              <div className="space-y-3">
                <div className="w-full flex items-center justify-center">
                  <Users className="w-12 h-12 text-purple-600 bg-purple-100 p-3 rounded-lg" />
                </div>
                <h3 className="text-lg font-semibold text-primary font-work">Analyse d&apos;Expert</h3>
                <p className="text-sm text-slate-600 font-nunito">Conseils personnalisés basés sur les tendances du marché</p>
              </div>
    
              <div className="space-y-3">
                <div className="w-full flex items-center justify-center">
                  <TrendingUp className="w-12 h-12 bg-indigo-100 text-indigo-600 p-3 rounded-lg" />
                </div>
                <h3 className="text-lg font-semibold text-primary font-work">Résultats Prouvés</h3>
                <p className="text-sm text-slate-600 font-nunito">Augmentez vos chances d&apos;être remarqué par les recruteurs</p>
              </div>
            </div>
            <TrustedBrands />
          </section>
    // <section className="w-full flex flex-col items-center bg-background">
    //   <section className="mt-30 w-[90%] lg:mt-40 lg:w-[90%] md:mt-30 md:justify-start min-h-fit md:min-h-fit flex flex-col items-center justify-start lg:justify-center lg:min-h-screen">
    //     <div className="flex flex-col-reverse justify-center items-center md:items-start lg:items-center lg:flex-row gap-4 md:gap-8 md:w-full lg:w-full">
    //       {/* left */}
    //       <div className="flex lg:flex-1 lg:flex md:w-[90%] flex-col items-start justify-center gap-2 md:flex md:gap-4">
    //         <h1 className="font-bold font-work text-3xl sm:text-3xl md:text-5xl lg:text-6xl lg:text-left text-primary lg:leading-14">
    //           <span className="text-nowrap">Transforme votre CV.</span> Décroche
    //           ton job de rêve.
    //         </h1>
    //         <p className="font-nunito text-lg text-hover md:text-2xl lg:text-xl">
    //           La solution complète pour votre évolution professionnelle
    //         </p>
    //         <Button
    //           size={"lg"}
    //           className="mt-4 py-6 text-base md:text-2xl md:py-8 font-bold bg-[#FFA810] hover:bg-[#FED070] font-work"
    //         >
    //           Créer mon compte maintenant
    //         </Button>
    //       </div>

    //       {/* right */}
    //       <div className="w-full md:w-full flex-1 flex items-center justify-center md:justify-center">
    //         <div className="">
    //           <Image
    //           className="w-[400px] h-[300px] md:w-[600px] md:h-[500px]"
    //             src="/hero/hero.svg"
    //             alt="illustration that represents the website goal of enhancing applicants CVs"
    //             width={450}
    //             height={300}
    //           />
    //         </div>
    //       </div>
    //     </div>
    //     <div className="my-12 md:flex md:my-6 gap-2 md:gap-8 lg:gap-8 font-work hidden text-hover sm:hidden">
    //       <div className="flex gap-1 items-center">
    //         <CheckSquare2 className="text-primary h-4 w-4 lg:h-6 lg:w-6" />
    //         <p className="text-[11px] lg:text-base md:text-xl text-nowrap">Candidat valorisé</p>
    //       </div>
    //       <div className="flex gap-1 items-center">
    //         <CheckSquare2 className="text-primary h-4 w-4 lg:h-6 lg:w-6" />
    //         <p className="text-[11px] lg:text-base md:text-xl text-nowrap">Opportunités ciblées</p>
    //       </div>
    //       <div className="flex gap-1 items-center">
    //         <CheckSquare2 className="text-primary h-4 w-4 lg:h-6 lg:w-6" />
    //         <p className="text-[11px] lg:text-base md:text-xl text-nowrap">Visibilité recruteur</p>
    //       </div>
    //     </div>
    //     <TrustedBrands />
    //   </section>
    // </section>
  );
}
