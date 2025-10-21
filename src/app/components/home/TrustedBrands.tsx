"use client";

import AutoScroll from "embla-carousel-auto-scroll";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/app/components/ui/carousel";
import Image from "next/image";

interface Logo {
  id: string;
  description: string;
  image: string;
  className?: string;
}

interface Logos3Props {
  heading?: string;
  logos?: Logo[];
  className?: string;
}

const TrustedBrands = ({
  heading = "Reconnu par ces entreprises",
  logos = [
    {
      id: "logo-1",
      description: "Logo 1",
      image: "/partners/AXA.svg",
      className: "h-16 w-auto",
    },
    {
      id: "logo-2",
      description: "Logo 2",
      image: "/partners/Marjane.png",
      className: "h-16 w-auto",
    },
    {
      id: "logo-3",
      description: "Logo 3",
      image: "/partners/MyJobBoard.png",
      className: "h-16 w-auto",
    },
    {
      id: "logo-4",
      description: "Logo 4",
      image: "/partners/OhMyCall.svg",
      className: "h-16 w-auto",
    },
    {
      id: "logo-5",
      description: "Logo 5",
      image: "/partners/OutSourcia.svg",
      className: "h-16 w-auto",
    },
    {
      id: "logo-6",
      description: "Logo 6",
      image: "/partners/TechnoPark.png",
      className: "h-16 w-auto",
    },
    {
      id: "logo-7",
      description: "Logo 7",
      image: "/partners/Tectra.png",
      className: "h-16 w-auto",
    },
  ],
}: Logos3Props) => {
  return (
    <section className="mb-20">
      <div className=" flex flex-col items-center text-center mt-8 lg:mt-0 ">
        <h3 className="text-pretty text-base lg:text-base font-work text-primary">
          {heading}
        </h3>
      </div>
      <div className="max-w-full pt-10 md:pt-10 lg:pt-8">
        <div className="relative flex items-center justify-center lg:max-w-5xl">
          <Carousel
            opts={{ loop: true }}
            plugins={[AutoScroll({ playOnInit: true })]}
          >
            <CarouselContent className="ml-0">
              {logos.map((logo) => (
                <CarouselItem
                  key={logo.id}
                  className="flex basis-1/3 justify-center pl-0 sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
                >
                  <div className="mx-0 lg:mx-10 flex gap-4 shrink-0 justify-center items-center">
                    <div>
                      <Image
                        src={logo.image}
                        alt={logo.description}
                        className={logo.className}
                        width={100}
                        height={100}
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="bg-linear-to-r from-background absolute inset-y-0 left-0 w-12 to-transparent"></div>
          <div className="bg-linear-to-l from-background absolute inset-y-0 right-0 w-12 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export { TrustedBrands };