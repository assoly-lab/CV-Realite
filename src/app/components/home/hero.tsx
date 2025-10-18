import Image from "next/image";
import { Button } from "../ui/button";
import { TrustedBrands } from "./TrustedBrands";

export default function Hero(){
    return (
        <section className="w-full flex flex-col items-center bg-background">
            <section className="w-[90%] min-h-screen flex gap-4">
                {/* left */}
            <div className="flex-1 flex flex-col items-start justify-center gap-2">
                <h1 className="font-bold font-work text-6xl text-left text-primary leading-14"><span className="text-nowrap">Transforme votre CV.</span> Décroche ton job de rêve.</h1>
                <p className="font-nunito text-hover text-xl">La solution complète pour votre évolution professionnelle</p>
                <Button size={"lg"} className="mt-4 py-6 text-base font-bold bg-[#FFA810] hover:bg-[#FED070] font-work" >Créer mon compte maintenant</Button>
            </div>

            {/* right */}
            <div className="flex-1 flex items-center justify-center">
                <div className="">
                    <Image src="/hero/hero.svg" alt="illustration that represents the website goal of enhancing applicants CVs" width={450} height={300} />
                </div>
            </div>
            </section>
            <TrustedBrands />

        </section>
    )
}